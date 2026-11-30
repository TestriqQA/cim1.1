import type { ReactNode } from "react";

export type GuideItem = { title: string; text: string };

/**
 * A plain content section (heading, intro, grid of short cards) used to add
 * depth to priority service pages (SEO 4-week plan, weeks 2-3). Server
 * component: adds no client JavaScript.
 */
export default function ServiceGuide({
    id,
    title,
    intro,
    items,
    accent,
    footer,
    columns = 4,
    badge,
    fullWidth = false,
    equalRows = false,
    divider,
}: {
    id?: string;
    /** Optional section pill shown above the title, styled by the page. */
    badge?: ReactNode;
    /** Drop the 1280px cap so the cards span the section, like the page's other sections. */
    fullWidth?: boolean;
    /** Same height for every card once they sit side by side (md and up); one-column phone cards fit their text. */
    equalRows?: boolean;
    /** Colour of a top dividing line, matching the page's other sections (e.g. "#555555"). */
    divider?: string;
    title: string;
    intro?: string;
    items: GuideItem[];
    /** CSS colour for the card marker, e.g. "var(--brand-blue-text)". */
    accent: string;
    footer?: ReactNode;
    columns?: 2 | 3 | 4;
}) {
    const grid = columns === 2 ? "md:grid-cols-2" : columns === 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2 xl:grid-cols-4";
    return (
        <section
            id={id}
            className={`py-12 sm:py-16 md:py-20 scroll-mt-20${divider ? " border-t" : ""}`}
            style={{ backgroundColor: "var(--background)", ...(divider ? { borderColor: divider } : {}) }}
        >
            <div className={`mx-auto px-4 sm:px-6 md:px-12 xl:px-20${fullWidth ? "" : " max-w-7xl"}`}>
                <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-12">
                    {badge}
                    <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl" style={{ color: "var(--foreground)" }}>
                        {title}
                    </h2>
                    {intro && (
                        <p className="mt-4 text-base sm:text-lg" style={{ color: "var(--secondary-text)" }}>
                            {intro}
                        </p>
                    )}
                </div>
                <div className={`grid grid-cols-1 gap-4 sm:gap-6 ${grid}${equalRows ? " md:auto-rows-fr" : ""}`}>
                    {items.map((item) => (
                        <div
                            key={item.title}
                            className="rounded-2xl border p-5 sm:p-6"
                            style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--border-color)" }}
                        >
                            <span aria-hidden="true" className="mb-4 block h-1 w-10 rounded-full" style={{ backgroundColor: accent }} />
                            <h3 className="mb-2 text-lg font-semibold" style={{ color: "var(--foreground)" }}>
                                {item.title}
                            </h3>
                            <p className="text-sm leading-relaxed sm:text-base" style={{ color: "var(--secondary-text)" }}>
                                {item.text}
                            </p>
                        </div>
                    ))}
                </div>
                {footer && (
                    <p className="mt-8 text-center text-sm sm:text-base" style={{ color: "var(--secondary-text)" }}>
                        {footer}
                    </p>
                )}
            </div>
        </section>
    );
}
