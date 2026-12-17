import type { CSSProperties, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Shared kit for the technology pages (2 a week from Dec 2026; Vue.js and Angular were the
// first built with it). Same look as the React and TypeScript pages, which keep their own files.
// A page sets its colours once with techTheme() on <main>; every section reads the CSS variables.

export type TechTheme = {
    /** Brand colour for borders, lines and the text-selection colour. */
    hex: string;
    /** Two brand shades used behind white text and for heading highlights. Keep both at 4.5:1 or
        more against white and 3:1 or more against #f0f0f0 and #1a1a1a. */
    gradient: [from: string, to: string];
    /** Token from globals.css for small text, readable in both themes. */
    accentText: string;
    /** Colour heading highlights with accentText instead of the gradient. For brand colours that
        look dim on the dark theme, such as greens (same choice as the Node.js and Java pages). */
    solidHeadings?: boolean;
};

export function techTheme({ hex, gradient, accentText, solidHeadings }: TechTheme): CSSProperties {
    const brand = `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})`;
    return {
        "--page-selection-bg": gradient[0],
        "--tech-hex": hex,
        "--tech-gradient": brand,
        "--tech-heading": solidHeadings ? `linear-gradient(var(${accentText}), var(${accentText}))` : brand,
        "--tech-text": `var(${accentText})`,
        "--tech-tint": `color-mix(in srgb, ${hex} 7%, transparent)`,
        "--tech-line": `color-mix(in srgb, ${hex} 28%, transparent)`,
        "--tech-hover": `color-mix(in srgb, ${hex} 60%, transparent)`,
    } as CSSProperties;
}

export const ACCENT_TEXT = "var(--tech-text)";
export const GRADIENT = "var(--tech-gradient)";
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

/** Heading words in the page colour. */
export function Highlight({ children }: { children: ReactNode }) {
    return <span style={{ background: "var(--tech-heading)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{children}</span>;
}

/** Small pill above a section heading. */
export function Badge({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
    return (
        <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold leading-none border"
            style={{ backgroundColor: "var(--tech-tint)", borderColor: "var(--tech-line)", color: ACCENT_TEXT }}
        >
            <Icon aria-hidden="true" className="flex-shrink-0" style={{ width: "1.15em", height: "1.15em" }} />
            {children}
        </span>
    );
}

export type Heading = { icon: LucideIcon; badge: string; title: string; highlight: string; intro: ReactNode };

/** Badge + H2 (last words in the page colour) + the section's direct-answer sentence. */
export function SectionHeader({ icon, badge, title, highlight, intro }: Heading) {
    return (
        <div className="text-center mb-10 md:mb-12">
            <div className="mb-4">
                <Badge icon={icon}>{badge}</Badge>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight" style={{ color: "var(--foreground)" }}>
                {title} <Highlight>{highlight}</Highlight>
            </h2>
            <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                {intro}
            </p>
        </div>
    );
}

/** A section on the page background or on the card background. */
export function Section({ tone = "page", children }: { tone?: "page" | "card"; children: ReactNode }) {
    return (
        <section className="py-16 md:py-20" style={{ backgroundColor: tone === "card" ? "var(--card-bg)" : "var(--background)" }}>
            <div className={SECTION_WRAP}>{children}</div>
        </section>
    );
}

/** Primary (filled) and secondary (outline) calls to action, both to /contact. */
export function CtaButtons({ primary, secondary, align = "center" }: { primary: string; secondary?: string; align?: "center" | "start" }) {
    return (
        <div className={`flex flex-col sm:flex-row flex-wrap items-center gap-4 ${align === "center" ? "justify-center" : "justify-center lg:justify-start"}`}>
            <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-white transition-all transform hover:scale-105 hover:shadow-lg hover:brightness-110 focus-visible:outline-none focus-visible:scale-105 focus-visible:shadow-lg"
                style={{ background: GRADIENT }}
            >
                {primary}
            </Link>
            {secondary && (
                <Link
                    href="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold border border-[color:var(--border-color)] transition-colors hover:border-[color:var(--tech-hex)] focus-visible:outline-none focus-visible:border-[color:var(--tech-hex)]"
                    style={{ color: "var(--foreground)", backgroundColor: "var(--card-bg)" }}
                >
                    {secondary}
                </Link>
            )}
        </div>
    );
}

/** A sentence with a call to action under it, used at the end of a section. */
export function SectionCta({ text, button }: { text: ReactNode; button: string }) {
    return (
        <div className="text-center">
            <p className="text-lg font-semibold mb-5" style={{ color: "var(--foreground)" }}>{text}</p>
            <CtaButtons primary={button} />
        </div>
    );
}
