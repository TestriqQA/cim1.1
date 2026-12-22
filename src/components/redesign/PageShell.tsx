"use client";

import { usePathname } from "next/navigation";

/** Applies the design to every page except the Sanity studio, which has its own. */
export default function PageShell({ children }: { children: React.ReactNode }) {
  return <div className={usePathname().startsWith("/cms") ? undefined : "rd"}>{children}</div>;
}
