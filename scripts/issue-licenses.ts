/**
 * ChimeGenius AI Pro - issue lifetime licenses with a custom daily limit
 * --------------------------------------------------------------------
 * Usage (from the repo root, with KV credentials in .env.local):
 *
 *   npx tsx --env-file=.env.local scripts/issue-licenses.ts <count> <dailyLimit> "<label>"
 *
 * Generates random keys and never overwrites an existing license. Records
 * have no expiry and no TTL. The daily quota belongs to the key, not the
 * device, so maxDevices is high: users can move to a new device with the
 * same key and carry on with the same allowance.
 *
 * Keys are printed once and are secrets. Do not commit them.
 * --------------------------------------------------------------------
 */

import { randomInt } from "node:crypto";
import { kv } from "@vercel/kv";
import type { LicenseRecord } from "../src/lib/cim/kv";
import { licenseKvKey } from "../src/lib/cim/kv";

// No 0/O/1/I, so keys are easy to read out and type.
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function newKey(): string {
  const group = () =>
    Array.from({ length: 4 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
  return `CIM-PRO-${group()}-${group()}-${group()}`;
}

async function main(): Promise<void> {
  const count = Number(process.argv[2]);
  const dailyLimit = Number(process.argv[3]);
  const label = process.argv[4];
  if (
    !Number.isInteger(count) || count < 1 || count > 50 ||
    !Number.isInteger(dailyLimit) || dailyLimit < 1 ||
    !label
  ) {
    throw new Error('Usage: issue-licenses.ts <count 1-50> <dailyLimit> "<label>"');
  }

  for (let i = 1; i <= count; i++) {
    const record: LicenseRecord = {
      key: newKey(),
      plan: "pro",
      status: "active",
      createdAt: Date.now(),
      expiresAt: null, // lifetime
      customerEmail: "",
      source: "manual",
      devices: [],
      maxDevices: 1000,
      dailyLimit,
      notes: `${label} ${i}`,
    };
    const saved = await kv.set(licenseKvKey(record.key), record, { nx: true });
    if (saved !== "OK") throw new Error("Key already exists; run again.");
    console.log(`${record.notes}: ${record.key}  (${dailyLimit}/day, lifetime)`);
  }
}

main().catch((err) => {
  console.error("Issuing failed:", err);
  process.exit(1);
});
