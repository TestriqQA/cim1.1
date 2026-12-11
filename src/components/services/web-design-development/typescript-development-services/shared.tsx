import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// TypeScript page colours: two TypeScript-like blues that both stay above 3.9:1 on the light and dark
// backgrounds (#235A97 was only 2.8:1 on dark); text that must meet
// contrast in both themes uses the shared --brand-blue-text token (serviceAccents.ts).
export const TS_GRADIENT = "linear-gradient(135deg, #2F74C0, #3B82D6)";
export const ACCENT_TEXT = "var(--brand-blue-text)";
export const ACCENT_HEX = "#3178C6";
// Wider card sections, as approved on the React page (11 Dec 2026).
export const SECTION_WRAP = "w-full max-w-[1536px] mx-auto px-6 md:px-10 xl:px-12";

const linkClass = "underline underline-offset-2 hover:underline";

/** Internal link in body copy, in the page accent. */
export function InLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <Link href={href} className={linkClass} style={{ color: ACCENT_TEXT }}>
            {children}
        </Link>
    );
}

/** Link to an official source, opened in a new tab. */
export function ExtLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass} style={{ color: ACCENT_TEXT }}>
            {children}
        </a>
    );
}

/** Small pill above a section heading. */
export function Badge({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
    return (
        <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold leading-none border"
            style={{ backgroundColor: "rgba(49, 120, 198, 0.06)", borderColor: "rgba(49, 120, 198, 0.2)", color: ACCENT_TEXT }}
        >
            <Icon aria-hidden="true" className="flex-shrink-0" style={{ width: "1.15em", height: "1.15em" }} />
            {children}
        </span>
    );
}

/** Badge + H2 (last words in the gradient) + the section's direct-answer sentence. */
export function SectionHeader({ icon, badge, title, highlight, intro }: { icon: LucideIcon; badge: string; title: string; highlight: string; intro: ReactNode }) {
    return (
        <div className="text-center mb-10 md:mb-12">
            <div className="mb-4">
                <Badge icon={icon}>{badge}</Badge>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight" style={{ color: "var(--foreground)" }}>
                {title}{" "}
                <span style={{ background: TS_GRADIENT, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{highlight}</span>
            </h2>
            <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                {intro}
            </p>
        </div>
    );
}

/** Primary (filled) and secondary (outline) calls to action, both to /contact. */
export function CtaButtons({ primary, secondary, align = "center" }: { primary: string; secondary?: string; align?: "center" | "start" }) {
    return (
        <div className={`flex flex-col sm:flex-row flex-wrap items-center gap-4 ${align === "center" ? "justify-center" : "justify-center lg:justify-start"}`}>
            <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-white transition-all transform hover:scale-105 hover:shadow-lg hover:brightness-110 focus-visible:outline-none focus-visible:scale-105 focus-visible:shadow-lg"
                style={{ background: TS_GRADIENT }}
            >
                {primary}
            </Link>
            {secondary && (
                <Link
                    href="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold border transition-colors hover:border-[#3178C6] focus-visible:outline-none focus-visible:border-[#3178C6]"
                    style={{ borderColor: "var(--border-color)", color: "var(--foreground)", backgroundColor: "var(--card-bg)" }}
                >
                    {secondary}
                </Link>
            )}
        </div>
    );
}
