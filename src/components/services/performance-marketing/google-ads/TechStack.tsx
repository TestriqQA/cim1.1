"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Layers, Activity, Zap, SlidersHorizontal } from "lucide-react";

// Tech Stack redesign (user, 1 Dec 2026: "something simple and good"; chose A
// "3 columns, no tabs"). All tools are visible at once: one card per category,
// each listing its tools as rows (logo on a white tile, name, short line).
// Replaced: the 3 tabs with a glowing active tab and logos that grew on hover.
// Tool fixes (user left them to me, "based on SEO and importance"): Google
// Optimize removed (Google shut it down in September 2023); Semrush uses the
// current purple mark (Semrush-icon.png, as on On-Page SEO); Google Ads Scripts
// and Google Ads API stay separate (two real products people search for).
export default function TechStack() {
    // Google Ads brand colors
    const googleBlue = "#4285f4";

    const categories: {
        id: string;
        label: string;
        icon: React.ElementType;
        tools: { name: string; description: string | React.ReactNode; logo: string; lightTile?: boolean }[];
    }[] = [
        {
            id: "tracking",
            label: "Tracking & Analytics",
            icon: Activity,
            tools: [
                { name: "Google Analytics 4", description: "Event Tracking", logo: "/images/organic_growth_and_seo/google-analytics-logo.webp" },
                { name: "Google Tag Manager", description: "Tag Management", logo: "/images/techstack_logos/google-tag-manager-logo.svg" },
                { name: "Google Looker Studio", description: "Reporting", logo: "/images/techstack_logos/Google-Looker-Studio-logo.svg" },
                { name: "Supermetrics", description: "Data Pipeline", logo: "/images/techstack_logos/Supermetrics-logo.jpg" },
            ],
        },
        {
            id: "automation",
            label: "Automation",
            icon: Zap,
            tools: [
                { name: "Google Ads Scripts", description: "Custom Automation", logo: "/images/performance-marketing-logos/google-ads-logo.svg" },
                { name: "Google Ads API", description: "Integration", logo: "/images/performance-marketing-logos/google-ads-logo.svg" },
                { name: "Zapier", description: "Workflow Automation", logo: "/images/ai_automation_logos/zapier-logo.svg" },
                { name: "HubSpot", description: "CRM Integration", logo: "/images/ai_automation_logos/hubspot-logo.png" },
            ],
        },
        {
            id: "optimization",
            label: "Optimization",
            icon: SlidersHorizontal,
            tools: [
                { name: "Optmyzr", description: "PPC Management", logo: "/images/techstack_logos/Optmyzr-logo.webp", lightTile: true },
                { name: "Hotjar", description: "User Behavior", logo: "/images/techstack_logos/Hotjar-logo.png" },
                { name: "Semrush", description: <Link href="/services/seo-services" className="hover:text-[var(--primary)] transition-colors">Keyword Research</Link>, logo: "/images/techstack_logos/Semrush-icon.png" },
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
                    {/* Section pill (user, 1 Dec 2026: every section gets one), the standard Tech Stack icon. */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${googleBlue}15`,
                            borderColor: `${googleBlue}40`,
                        }}
                    >
                        <Layers className="w-4 h-4" style={{ color: "var(--accent-google-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-google-text)" }}>
                            Our Tech Stack
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Our <span style={{ color: "var(--accent-google-text)" }}>Tech Stack</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Premium tools for tracking, automation, and continuous optimization.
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
                                        style={{ backgroundColor: `${googleBlue}15` }}
                                    >
                                        <Icon aria-hidden="true" className="w-6 h-6" style={{ color: "var(--accent-google-text)" }} />
                                    </div>
                                    <h3 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>
                                        {cat.label}
                                    </h3>
                                </div>

                                <ul className="space-y-4">
                                    {cat.tools.map((tool) => (
                                        <li key={tool.name} className="flex items-center gap-4">
                                            {/* No white tile behind the logo (user, 1 Dec 2026: "remove the white background", then "remove the border from it"); each mark reads on both themes except Optmyzr, whose navy ring vanishes on the dark card, so it keeps a white tile (lightTile). */}
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${tool.lightTile ? "bg-white" : ""}`}>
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
