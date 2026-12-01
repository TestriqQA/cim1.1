"use client";

import { Quote, UserPen, BookMarked, Unlink, Newspaper, Link2 } from "lucide-react";
import Link from "next/link";

// Types of Backlinks, "open cards" (user, 1 Dec 2026: redesign the flip cards;
// chose A). Each card shows everything at once: icon, title, the short line,
// the full description and the 3 examples as chips. The old 3D flip only
// revealed the description and examples on mouse hover, so phones and
// keyboard users barely saw them. Hover is calm, like Why Choose Us: the
// border turns cyan and the icon tile fills; no flip, lift or shadow.
export default function SolutionTypes() {
    // Link Building Cyan theme color
    const linkCyan = "#06b6d4";

    // Icons by meaning (Technical SEO set, 30 Nov 2026): editorial links =
    // Quote (was FileEdit; earned citations and quotes), guest posts = UserPen
    // (was Users; as on Our Service), resource pages = BookMarked, broken links =
    // Unlink (was LinkIcon, a whole link like the section pill's), HARO & press =
    // Newspaper.
    const linkTypes = [
        {
            id: 1,
            icon: Quote,
            title: "Editorial Links",
            frontDesc: "Natural links earned through quality content",
            backDesc: <>When other sites link to yours because your <Link href="/services/seo-services/seo-content-writing-services" className="underline underline-offset-2 hover:text-[var(--accent-cyan-text)] transition-colors">content is valuable</Link>, informative, or newsworthy. These are the most valuable type of backlinks.</>,
            examples: ["Resource citations", "Expert quotes", "Data references"],
        },
        {
            id: 2,
            icon: UserPen,
            title: "Guest Post Links",
            frontDesc: "Contextual links from authored content",
            backDesc: "Links placed within guest articles you write for other websites. These provide context and relevance while building relationships.",
            examples: ["Industry blogs", "Niche publications", "Partner sites"],
        },
        {
            id: 3,
            icon: BookMarked,
            title: "Resource Page Links",
            frontDesc: "Links from curated resource lists",
            backDesc: "Getting your content featured on resource pages that curate the best content in a specific topic or industry.",
            examples: ["University pages", "Industry roundups", "Tool lists"],
        },
        {
            id: 4,
            icon: Unlink,
            title: "Broken Link Building",
            frontDesc: "Replacing dead links with your content",
            backDesc: "Finding broken links on other sites and offering your relevant content as a replacement. Win-win for both parties.",
            examples: ["404 pages", "Outdated resources", "Moved content"],
        },
        {
            id: 5,
            icon: Newspaper,
            title: "HARO & Press",
            frontDesc: "Media coverage and journalist requests",
            backDesc: <>Responding to journalist queries and getting featured in <Link href="/services/performance-marketing" className="underline underline-offset-2 hover:text-[var(--accent-cyan-text)] transition-colors">news articles</Link>, earning high-authority editorial links.</>,
            examples: ["News articles", "Expert roundups", "Industry reports"],
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--background)", borderColor: "#555555" }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                {/* Header */}
                <div className="text-center mb-10 md:mb-12">
                    {/* Badge: the page's own "Link Strategies" pill with Link2 (links), kept. */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${linkCyan}15`,
                            borderColor: `${linkCyan}40`,
                        }}
                    >
                        <Link2 className="w-4 h-4" style={{ color: linkCyan }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-cyan-text)" }}>
                            Link Strategies
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Types of <span style={{ color: "var(--accent-cyan-text)" }}>Backlinks</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        We acquire diverse, high-quality backlinks tailored to your industry and goals.
                    </p>
                </div>

                {/* Equal cards side by side (lg:auto-rows-fr from 1024; at 768-1023
                    each row sizes to its own pair). With 5 cards the last one spans
                    both columns at 768-1023 instead of sitting alone. From 1024 the grid
                    has 6 tracks with each card spanning 2, so the last row's two cards
                    sit centred (the 4th starts at track 2). Phone cards fit their text. */}
                <div className="grid lg:auto-rows-fr md:grid-cols-2 lg:grid-cols-6 gap-6">
                    {linkTypes.map((type, idx) => {
                        const Icon = type.icon;
                        return (
                            <div
                                key={type.id}
                                className={`group h-full flex flex-col p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-[#06b6d4]/60 lg:col-span-2 ${idx === linkTypes.length - 1 ? "md:col-span-2" : ""} ${idx === 3 ? "lg:col-start-2" : ""}`}
                                style={{ backgroundColor: "var(--card-bg)" }}
                            >
                                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 bg-[#06b6d4]/15 text-[#06b6d4] transition-colors duration-300 motion-reduce:transition-none group-hover:bg-[#155e75] group-hover:text-white">
                                    <Icon aria-hidden="true" className="w-7 h-7" />
                                </div>

                                <h3 className="text-xl font-bold mb-1.5" style={{ color: "var(--foreground)" }}>
                                    {type.title}
                                </h3>
                                {/* The short line (was the card front) as a subtitle. */}
                                <p className="text-sm font-medium" style={{ color: "var(--accent-cyan-text)" }}>
                                    {type.frontDesc}
                                </p>

                                {/* The full description (was the card back). */}
                                <p className="mt-4 pt-4 border-t border-[var(--border-color)] leading-relaxed flex-1" style={{ color: "var(--secondary-text)" }}>
                                    {type.backDesc}
                                </p>

                                <div className="mt-5">
                                    <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--secondary-text)" }}>
                                        Examples
                                    </p>
                                    <ul className="flex flex-wrap gap-2">
                                        {type.examples.map((ex) => (
                                            <li
                                                key={ex}
                                                className="px-3 py-1 rounded-full text-xs font-medium border border-[var(--border-color)]"
                                                style={{ color: "var(--foreground)", backgroundColor: "var(--background)" }}
                                            >
                                                {ex}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
