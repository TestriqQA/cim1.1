"use client";

import Link from "next/link";
import { ShoppingCart, MousePointerClick, Smartphone, Video, Repeat, Puzzle, Eye } from "lucide-react";

export default function SolutionTypes() {
    // Meta brand color (section pill)
    const metaBlue = "#1877f2";

    // One colour per row, picked by its heading (as on Google Ads).
    // color = tile tint and hover border, text = the site's light/dark-safe text
    // token for the icon, fill = the tile's hover fill (white icon >= 5:1).
    const palette = {
        violet: { color: "#8b5cf6", text: "var(--accent-violet-text)", fill: "#6d28d9" }, // Awareness: brand
        sky: { color: "#0ea5e9", text: "var(--accent-sky-text)", fill: "#0369a1" }, // Consideration: engagement, clicks
        green: { color: "#22c55e", text: "var(--accent-green-text)", fill: "#15803d" }, // Conversions: sales
        indigo: { color: "#6366f1", text: "var(--accent-indigo-text)", fill: "#4338ca" }, // App Promotion: apps
        red: { color: "#ef4444", text: "var(--accent-red-text)", fill: "#b91c1c" }, // Video Marketing: video
        teal: { color: "#14b8a6", text: "var(--accent-teal-text)", fill: "#0f766e" }, // Remarketing: coming back
    };

    // Icons match their heading: Awareness Megaphone (was Users), Consideration
    // MousePointerClick (was MessageSquare, too close to Messenger), App
    // Promotion Smartphone (same as the App Install card), Video Marketing Video.
    const objectives = [
        {
            icon: Eye,
            title: <Link href="/services/web-design-development/branding-services" className="hover:text-[var(--primary)] transition-colors">Awareness</Link>,
            description: "Build brand recognition and reach new audiences.",
            metrics: ["Reach", "Brand Lift", "Ad Recall", "Video Views"],
            accent: palette.violet,
        },
        {
            icon: MousePointerClick,
            title: "Consideration",
            description: "Drive engagement and interest in your products.",
            metrics: ["Engagement", "Traffic", "Video Views", "Messages"],
            accent: palette.sky,
        },
        {
            icon: ShoppingCart,
            title: "Conversions",
            description: "Generate leads, sales, and valuable customer actions.",
            metrics: ["Purchases", "Leads", "Add to Cart", "Checkout"],
            accent: palette.green,
        },
        {
            icon: Smartphone,
            title: <Link href="/services/mobile-app-development" className="hover:text-[var(--primary)] transition-colors">App Promotion</Link>,
            description: "Drive installs and engagement for your mobile app.",
            metrics: ["Installs", "App Events", "ROAS", "Retention"],
            accent: palette.indigo,
        },
        {
            icon: Video,
            title: <Link href="/services/social-media-marketing-services/video-marketing-agency" className="hover:text-[var(--primary)] transition-colors">Video Marketing</Link>,
            description: "Capture attention with immersive video content.",
            metrics: ["ThruPlays", "View Rate", "Watch Time", "Shares"],
            accent: palette.red,
        },
        {
            icon: Repeat,
            title: "Remarketing",
            description: "Re-engage past visitors and nurture warm leads.",
            metrics: ["Frequency", "Conversions", "ROAS", "LTV"],
            accent: palette.teal,
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--card-bg)", borderColor: "#555555" }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                {/* Header */}
                <div className="text-center mb-10 md:mb-12">
                    {/* Badge (wording kept; the standard Solutions icon) */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${metaBlue}15`,
                            borderColor: `${metaBlue}40`,
                        }}
                    >
                        <Puzzle className="w-4 h-4" style={{ color: "var(--accent-meta-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-meta-text)" }}>
                            Campaign Objectives
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Campaign <span style={{ color: "var(--accent-meta-text)" }}>Objectives</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Full-funnel strategies aligned with your business goals.
                    </p>
                </div>

                {/* Wide rows, as on Google Ads. Replaces the expanding-circle cards
                    (scale, 360° icon spin, corner accent). Icon tile on the left (on
                    top below 640px); title, description and the metrics as chips on
                    the bottom line. Hover is calm: border in the row's colour, icon
                    tile fills. 2 columns from 1024; rows in a line share its height. */}
                <div className="grid lg:grid-cols-2 gap-6">
                    {objectives.map((objective, idx) => {
                        const Icon = objective.icon;
                        return (
                            <div
                                key={idx}
                                className="group h-full flex flex-col sm:flex-row gap-4 sm:gap-5 p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-[var(--sol-color)]"
                                style={{ backgroundColor: "var(--background)", ["--sol-color" as string]: `${objective.accent.color}99`, ["--sol-fill" as string]: objective.accent.fill }}
                            >
                                <div
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[var(--sol-fill)]"
                                    style={{ backgroundColor: `${objective.accent.color}15` }}
                                >
                                    <Icon aria-hidden="true" className="w-7 h-7 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: objective.accent.text }} />
                                </div>

                                <div className="min-w-0 flex-1 flex flex-col">
                                    <h3 className="text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
                                        {objective.title}
                                    </h3>
                                    <p className="leading-relaxed mb-4 flex-1" style={{ color: "var(--secondary-text)" }}>
                                        {objective.description}
                                    </p>
                                    <ul className="flex flex-wrap gap-2">
                                        {objective.metrics.map((metric) => (
                                            <li
                                                key={metric}
                                                className="px-3 py-1 rounded-full text-xs font-medium border border-[var(--border-color)]"
                                                style={{ color: "var(--foreground)", backgroundColor: "var(--card-bg)" }}
                                            >
                                                {metric}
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
