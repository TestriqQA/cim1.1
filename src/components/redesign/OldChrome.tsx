"use client";

import { usePathname } from "next/navigation";

/** Pages that already have the new design bring their own header and footer. */
const REDESIGNED = new Set(["/"]);

/** Shows the old header or footer everywhere except on redesigned pages. */
export default function OldChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return REDESIGNED.has(pathname) ? null : children;
}
