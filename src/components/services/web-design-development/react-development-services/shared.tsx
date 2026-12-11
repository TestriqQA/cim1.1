import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// React page colours. The gradient uses react.dev's own blues; text that must meet
// contrast in both themes uses the shared --accent-sky-text token (serviceAccents.ts).
export const REACT_GRADIENT = "linear-gradient(135deg, #087EA4, #149ECA)";
export const ACCENT_TEXT = "var(--accent-sky-text)";
export const ACCENT_HEX = "#087EA4";

const linkClass = "underline underline-offset-2 hover:underline";

/** Internal link in body copy, in the page accent. */
export function InLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <Link href={href} className={linkClass} style={{ color: ACCENT_TEXT }}>
            {children}
        </Link>
    );
}

/** Link to an outside source (official documentation), opened in a new tab. */
export function ExtLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass} style={{ color: ACCENT_TEXT }}>
            {children}
        </a>
    );
}

/** Small pill above a section heading, as on the other tech pages. */
export function Badge({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
    return (
        <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold leading-none border"
            style={{ backgroundColor: "rgba(8, 126, 164, 0.06)", borderColor: "rgba(8, 126, 164, 0.2)", color: ACCENT_TEXT }}
        >
            <Icon aria-hidden="true" className="flex-shrink-0" style={{ width: "1.15em", height: "1.15em" }} />
            {children}
        </span>
    );
}

/** Badge + H2 (last words in the gradient) + the section's direct-answer sentence. */
export function SectionHeader({
    icon,
    badge,
    title,
    highlight,
    intro,
}: {
    icon: LucideIcon;
    badge: string;
    title: string;
    highlight: string;
    intro: ReactNode;
}) {
    return (
        <div className="text-center mb-10 md:mb-12">
            <div className="mb-4">
                <Badge icon={icon}>{badge}</Badge>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight" style={{ color: "var(--foreground)" }}>
                {title}{" "}
                <span style={{ background: REACT_GRADIENT, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    {highlight}
                </span>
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
                style={{ background: REACT_GRADIENT }}
            >
                {primary}
            </Link>
            {secondary && (
                <Link
                    href="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold border transition-colors hover:border-[#087EA4] focus-visible:outline-none focus-visible:border-[#087EA4]"
                    style={{ borderColor: "var(--border-color)", color: "var(--foreground)", backgroundColor: "var(--card-bg)" }}
                >
                    {secondary}
                </Link>
            )}
        </div>
    );
}
