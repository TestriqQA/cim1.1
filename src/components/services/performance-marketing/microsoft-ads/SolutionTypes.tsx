"use client";

import Link from "next/link";
import { Users, Briefcase, Monitor, Network, Puzzle } from "lucide-react";

export default function SolutionTypes() {
    // Microsoft brand colors
    const msBlue = "#0078D4";

    // One colour per row, picked by its heading (as on Google Ads; this page
    // has 4 rows, so 4 colours). color = tile tint and hover border, text = the
    // site's light/dark-safe text token for the icon, fill = the tile's hover
    // fill (white icon >= 4.5:1).
    const palette = {
        linkedin: { color: "#0077B5", text: "var(--accent-linkedin-text)", fill: "#005e93" }, // B2B Targeting: LinkedIn data
        violet: { color: "#8b5cf6", text: "var(--accent-violet-text)", fill: "#6d28d9" }, // Audience Intelligence: insight
        amber: { color: "#FFB900", text: "var(--accent-amber-text)", fill: "#8a5a00" }, // Desktop Dominance: leading share
        teal: { color: "#14b8a6", text: "var(--accent-teal-text)", fill: "#0f766e" }, // Cross-Channel: connecting channels
    };

    // Flip cards removed: the front and back text are both shown, and the
    // back's stat is the chip on the bottom line. Icons match the headings:
    // Desktop Dominance Monitor (was Target), Cross-Channel Network (was
    // BarChart2). Two stats had unverifiable numbers and now use the card's
    // own wording: "900M+ Monthly Users" -> "Intent Signals", "24% Desktop
    // Market Share" -> "Significant Desktop Share".
    const solutions = [
        {
            title: <Link href="/services/performance-marketing/linkedin-ads" className="hover:text-[var(--primary)] transition-colors">B2B Targeting</Link>,
            icon: Briefcase,
            frontDescription: "Reach decision-makers via LinkedIn profile targeting on search.",
            backDescription: "Target by Company, Job Function, and Industry directly within your search campaigns to capture high-value B2B leads.",
            stats: "Higher Conv. Rate via LinkedIn Data",
            accent: palette.linkedin,
        },
        {
            title: <Link href="/services/performance-marketing" className="hover:text-[var(--primary)] transition-colors">Audience Intelligence</Link>,
            icon: Users,
            frontDescription: "Connect with users across the Microsoft Audience Network.",
            backDescription: "Leverage Microsoft's graph to reach users on Outlook, Edge, and MSN with high accuracy intent signals.",
            stats: "Intent Signals",
            accent: palette.violet,
        },
        {
            title: "Desktop Dominance",
            icon: Monitor,
            frontDescription: "Capture the high-converting desktop traffic segment.",
            backDescription: "Microsoft Search Network has significant desktop market share, often capturing users with higher purchasing power.",
            stats: "Significant Desktop Share",
            accent: palette.amber,
        },
        {
            title: <Link href="/blog/digital-marketing-strategy-planning-to-execution" className="hover:text-[var(--primary)] transition-colors">Cross-Channel</Link>,
            icon: Network,
            frontDescription: "Unified reporting across Search and Native.",
            backDescription: "Manage and optimize your campaigns holistically to drive efficiency and incrementally across channels.",
            stats: "Unified Attribution",
            accent: palette.teal,
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--background)", borderColor: "#555555" }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div className="text-center mb-10 md:mb-12">
                    {/* Badge (standard Our Solutions icon; wording kept) */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${msBlue}15`,
                            borderColor: `${msBlue}40`,
                        }}
                    >
                        <Puzzle className="w-4 h-4" style={{ color: "var(--accent-microsoft-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-microsoft-text)" }}>
                            Platform Benefits
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Strategic{" "}
                        <span
                            style={{ color: "var(--accent-microsoft-text)" }}
                        >
                            Advantages
                        </span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Unique capabilities that set Microsoft Advertising apart.
                    </p>
                </div>

                {/* Wide rows (as the approved Google Ads Our Solutions). Icon tile
                    on the left (on top below 640px); title, both descriptions and
                    the stat as a chip on the right. Hover is calm: border in the
                    row's colour, icon tile fills. 2 columns from 1024. */}
                <div className="grid lg:grid-cols-2 gap-6">
                    {solutions.map((solution, idx) => {
                        const Icon = solution.icon;
                        return (
                            <div
                                key={idx}
                                className="group h-full flex flex-col sm:flex-row gap-4 sm:gap-5 p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-[var(--sol-color)]"
                                style={{ backgroundColor: "var(--card-bg)", ["--sol-color" as string]: `${solution.accent.color}99`, ["--sol-fill" as string]: solution.accent.fill }}
                            >
                                <div
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[var(--sol-fill)]"
                                    style={{ backgroundColor: `${solution.accent.color}15` }}
                                >
                                    <Icon aria-hidden="true" className="w-7 h-7 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: solution.accent.text }} />
                                </div>

                                <div className="min-w-0 flex-1 flex flex-col">
                                    <h3 className="text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
                                        {solution.title}
                                    </h3>
                                    <p className="leading-relaxed mb-2 font-medium" style={{ color: "var(--foreground)" }}>
                                        {solution.frontDescription}
                                    </p>
                                    <p className="leading-relaxed mb-4 flex-1" style={{ color: "var(--secondary-text)" }}>
                                        {solution.backDescription}
                                    </p>
                                    <ul className="flex flex-wrap gap-2">
                                        <li
                                            className="px-3 py-1 rounded-full text-xs font-medium border border-[var(--border-color)]"
                                            style={{ color: "var(--foreground)", backgroundColor: "var(--background)" }}
                                        >
                                            {solution.stats}
                                        </li>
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
