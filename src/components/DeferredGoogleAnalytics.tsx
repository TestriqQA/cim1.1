"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { useEffect, useState } from "react";

/**
 * Loads Google Analytics (gtag.js) lazily — on the first user interaction, or
 * after FALLBACK_MS for passive readers, whichever comes first. gtag.js costs
 * 250–500 ms of main-thread work on a mid-range phone; with the old ~3s idle
 * fallback that landed inside the page-load window and was the largest single
 * contributor to Total Blocking Time on every page (Lighthouse, Nov 2026).
 * Engaged sessions are all still tracked; the only sessions not captured are
 * visitors who leave within FALLBACK_MS without scrolling, tapping or typing.
 */
const FALLBACK_MS = 15000;

/**
 * Sends a GA4 event once gtag exists. A tap on a phone link can be the visit's
 * first interaction, which only starts loading gtag, so wait briefly (max 5 s).
 */
function sendWhenReady(name: string, params: Record<string, string>, tries = 0) {
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag === "function") {
    try { gtag("event", name, params); } catch { /* analytics best-effort */ }
    return;
  }
  if (tries < 25) window.setTimeout(() => sendWhenReady(name, params, tries + 1), 200);
}

export default function DeferredGoogleAnalytics({ gaId }: { gaId: string }) {
  const [shouldLoad, setShouldLoad] = useState(false);

  // Count taps on phone numbers and email addresses anywhere on the site
  // (9 Dec 2026): many buyers call instead of using a form, and those leads were
  // invisible. Events: phone_click / email_click, with the number or address.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href^="tel:"], a[href^="mailto:"]');
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const isPhone = href.startsWith("tel:");
      const target = href.replace(/^(tel|mailto):/, "").split("?")[0];
      sendWhenReady(isPhone ? "phone_click" : "email_click", { link_url: target });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  useEffect(() => {
    if (shouldLoad) return;

    const load = () => setShouldLoad(true);

    // Fallback so analytics still fires for passive readers.
    const timerId = window.setTimeout(load, FALLBACK_MS);

    // First real interaction loads it immediately.
    const opts: AddEventListenerOptions = { once: true, passive: true };
    const events: (keyof WindowEventMap)[] = [
      "scroll",
      "pointerdown",
      "keydown",
      "touchstart",
    ];
    events.forEach((e) => window.addEventListener(e, load, opts));

    return () => {
      events.forEach((e) => window.removeEventListener(e, load));
      window.clearTimeout(timerId);
    };
  }, [shouldLoad]);

  return shouldLoad ? <GoogleAnalytics gaId={gaId} /> : null;
}
