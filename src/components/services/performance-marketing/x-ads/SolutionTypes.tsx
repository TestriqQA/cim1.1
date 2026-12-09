"use client";

import Link from "next/link";
import { Flame, Globe2, Target, Smartphone, Puzzle } from "lucide-react";

export default function SolutionTypes() {

    // One colour per row, picked by its heading (as on Google Ads Our Solutions).
    // color = tile tint and hover border, text = the site's light/dark-safe text
    // token for the icon, fill = the tile's hover fill (white icon >= 5:1).
    const palette = {
        orange: { color: "#f97316", text: "var(--accent-orange-text)", fill: "#c2410c" }, // Launch & Connect: buzz, heat
        indigo: { color: "#6366f1", text: "var(--accent-indigo-text)", fill: "#4338ca" }, // App Installs: mobile tech
        teal: { color: "#14b8a6", text: "var(--accent-teal-text)", fill: "#0f766e" }, // Cultural Relevance: global dialogue
        red: { color: "#ef4444", text: "var(--accent-red-text)", fill: "#b91c1c" }, // Precision Targeting: bullseye
    };

    // The back-of-card text and stat are now always visible. "+40% Brand Recall"
    // became "Brand Recall" (unverifiable number in a label).
    const solutions = [
        {
            title: <Link href="/services/web-design-development/branding-services" className="hover:text-[var(--primary)] transition-colors">Launch & Connect</Link>,
            icon: Flame,
            frontDescription: "Create massive buzz for new product launches or major announcements.",
            backDescription: "Use Trend Takeovers and First View metrics to ensure your brand is the first thing users see. Perfect for maximizing Day 1 impact.",
            stats: "Brand Recall",
            accent: palette.orange,
        },
        {
            title: <Link href="/services/mobile-app-development" className="hover:text-[var(--primary)] transition-colors">App Installs</Link>,
            icon: Smartphone,
            frontDescription: "Drive high-intent downloads with specialized App Cards.",
            backDescription: "Leverage X's mobile-first audience. App Cards feature an 'Install' button and rating preview to drive seamless conversions.",
            stats: "High LTV Users",
            accent: palette.indigo,
        },
        {
            title: "Cultural Relevance",
            icon: Globe2,
            frontDescription: "Join the conversation during live events and trending topics.",
            backDescription: "Target keywords related to live TV, sports events, or cultural moments to insert your brand into the global dialogue.",
            stats: "Real-Time Engagement",
            accent: palette.teal,
        },
        {
            title: <Link href="/services/performance-marketing" className="hover:text-[var(--primary)] transition-colors">Precision Targeting</Link>,
            icon: Target,
            frontDescription: "Target based on conversations, keywords, and followalike audiences.",
            backDescription: "Reach people who are talking about specific topics or are similar to followers of your competitors.",
            stats: "Keyword Contextual",
            accent: palette.red,
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t border-gray-400 dark:border-gray-800"
            style={{
                backgroundColor: "var(--background)",
            }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                {/* Header */}
                <div className="text-center mb-10 md:mb-12">
                    {/* Badge (wording kept; standard Our Solutions icon) */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: "color-mix(in srgb, var(--foreground) 8%, transparent)",
                            borderColor: "color-mix(in srgb, var(--foreground) 22%, transparent)",
                        }}
                    >
                        <Puzzle className="w-4 h-4" style={{ color: "var(--foreground)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                            Targeting Precision
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Targeting Precision
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        X offers unique targeting signals based on what people are actually talking about right now.
                    </p>
                </div>

                {/* Wide rows (as on Google Ads). Replaces the 3D flip cards, whose
                    back text showed only when a mouse flipped the card. Icon tile on
                    the left (on top below 640px); title, both descriptions and the
                    stat as a chip on the bottom line. 2 columns from 1024. */}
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
                                    <Icon aria-hidden="true" className="w-7 h-7 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-[var(--background)]" style={{ color: solution.accent.text }} />
                                </div>

                                <div className="min-w-0 flex-1 flex flex-col">
                                    <h3 className="text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
                                        {solution.title}
                                    </h3>
                                    <p className="leading-relaxed mb-2" style={{ color: "var(--foreground)" }}>
                                        {solution.frontDescription}
                                    </p>
                                    <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: "var(--secondary-text)" }}>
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
