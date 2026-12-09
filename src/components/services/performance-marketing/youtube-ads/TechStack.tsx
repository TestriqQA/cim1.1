"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Layers, LayoutDashboard, Palette, Activity } from "lucide-react";

// Tech Stack redesign (as the approved Google Ads Tech Stack: "3 columns, no
// tabs"). All tools are visible at once: one card per category, each listing
// its tools as rows (logo on a white tile, name, short line). Replaced: the 3
// tabs (only one category visible at a time) and the cards that lifted with a
// shadow on hover.
export default function TechStack() {
    // YouTube brand colors
    const youtubeRed = "#FF0000";

    const categories: {
        id: string;
        label: string;
        icon: React.ElementType;
        tools: { name: string; description: string | React.ReactNode; logo: string }[];
    }[] = [
        {
            id: "platform",
            label: "Ad Platform",
            icon: LayoutDashboard,
            tools: [
                { name: "Google Ads", description: "Campaign Manager", logo: "/images/performance-marketing-logos/google-ads-logo.svg" },
                { name: "YouTube Studio", description: "Channel Management", logo: "/images/performance-marketing-logos/youtube-ads-logo.png" },
                { name: "DV360", description: "Programmatic", logo: "/images/techstack_logos/DV360-Logo.webp" },
            ],
        },
        {
            id: "creative",
            label: "Creative Tools",
            icon: Palette,
            tools: [
                { name: "Adobe Premiere", description: <Link href="/services/social-media-marketing-services/video-marketing-agency" className="hover:text-[var(--primary)] transition-colors">Video Editing</Link>, logo: "/images/techstack_logos/Adobe-Premiere-logo.png" },
                { name: "After Effects", description: "Motion Graphics", logo: "/images/brand-identity-design-logos/Adobe_After_Effects_logo.png" },
                { name: "Canva", description: <Link href="/services/brand-identity-design" className="hover:text-[var(--primary)] transition-colors">Thumnails & Assets</Link>, logo: "/images/brand-identity-design-logos/canva-logo.png" },
                { name: "CapCut", description: "Shorts Editing", logo: "/images/techstack_logos/Capcut-logo.png" },
            ],
        },
        {
            id: "analytics",
            label: "Analytics & Data",
            icon: Activity,
            tools: [
                { name: "Google Analytics 4", description: <Link href="/blog/data-analytics-insights-action" className="hover:text-[var(--primary)] transition-colors">Web Tracking</Link>, logo: "/images/organic_growth_and_seo/google-analytics-logo.webp" },
                { name: "Google Tag Manager", description: "Tag Implementation", logo: "/images/techstack_logos/google-tag-manager-logo.svg" },
                { name: "Looker Studio", description: "Reporting", logo: "/images/techstack_logos/Google-Looker-Studio-logo.svg" },
            ],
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
                    {/* Section pill (every section gets one), the standard Tech Stack icon. */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${youtubeRed}15`,
                            borderColor: `${youtubeRed}40`,
                        }}
                    >
                        <Layers className="w-4 h-4" style={{ color: "var(--accent-red-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-red-text)" }}>
                            Our Tech Stack
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Our{" "}
                        <span
                            className="text-transparent bg-clip-text"
                            style={{ backgroundImage: `linear-gradient(to right, ${youtubeRed}, #ff5555)` }}
                        >
                            Tech Stack
                        </span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Professional tools for high-quality video production and precise ad targeting.
                    </p>
                </div>

                {/* One card per category, side by side from 1024, stacked below. */}
                <div className="grid lg:grid-cols-3 gap-6 lg:items-start">
                    {categories.map((cat) => {
                        const Icon = cat.icon;
                        return (
                            <div
                                key={cat.id}
                                className="p-6 md:p-8 rounded-2xl border border-[var(--border-color)]"
                                style={{ backgroundColor: "var(--card-bg)" }}
                            >
                                <div className="flex items-center gap-3 pb-5 mb-5 border-b border-[var(--border-color)]">
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                                        style={{ backgroundColor: `${youtubeRed}15` }}
                                    >
                                        <Icon aria-hidden="true" className="w-6 h-6" style={{ color: "var(--accent-red-text)" }} />
                                    </div>
                                    <h3 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>
                                        {cat.label}
                                    </h3>
                                </div>

                                <ul className="space-y-4">
                                    {cat.tools.map((tool) => (
                                        <li key={tool.name} className="flex items-center gap-4">
                                            {/* No white tile behind the logo (user, 1 Dec 2026: "remove the white background", then "remove the border from it"); each mark reads on both themes. */}
                                            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                                                <Image
                                                    src={tool.logo}
                                                    alt={tool.name}
                                                    width={32}
                                                    height={32}
                                                    className="w-8 h-8 object-contain"
                                                />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
                                                    {tool.name}
                                                </p>
                                                <p className="text-sm" style={{ color: "var(--secondary-text)" }}>
                                                    {tool.description}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
