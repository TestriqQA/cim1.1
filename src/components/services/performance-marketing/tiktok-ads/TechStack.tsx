"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Layers, Clapperboard, Activity, Zap } from "lucide-react";

// Tech Stack redesign, ported from Google Ads ("3 columns, no tabs"). All tools
// are visible at once: one card per former tab, each listing its tools as rows
// (logo on a white tile, name, short line). Replaced: the 3 tabs with a
// gradient, glowing active tab, and cards that lifted and grew on hover.
export default function TechStack() {
    // TikTok brand color
    const tiktokPink = "#ff0050";

    const categories: {
        id: string;
        label: string;
        icon: React.ElementType;
        tools: { name: string; description: string | React.ReactNode; logo: string }[];
    }[] = [
        {
            id: "ads",
            label: "Ads & Creative",
            icon: Clapperboard,
            tools: [
                { name: "TikTok Ads Manager", description: "Campaign Management", logo: "/images/performance-marketing-logos/tiktok-ads-logo.webp" },
                { name: "CapCut", description: "Video Editing", logo: "/images/techstack_logos/Capcut-logo.png" },
                { name: "Canva", description: <Link href="/services/brand-identity-design" className="hover:text-[var(--primary)] transition-colors">Creative Design</Link>, logo: "/images/brand-identity-design-logos/canva-logo.png" },
                { name: "Figma", description: "Ad Design", logo: "/images/techstack_logos/figma-logo.svg" },
            ],
        },
        {
            id: "tracking",
            label: "Tracking",
            icon: Activity,
            tools: [
                { name: "TikTok Pixel", description: "Conversion Tracking", logo: "/images/performance-marketing-logos/tiktok-ads-logo.webp" },
                { name: "TikTok Events API", description: "Server-Side Events", logo: "/images/performance-marketing-logos/tiktok-ads-logo.webp" },
                { name: "Google Analytics", description: <Link href="/services/seo-services" className="hover:text-[var(--primary)] transition-colors">Web Analytics</Link>, logo: "/images/organic_growth_and_seo/google-analytics-logo.webp" },
                { name: "Triple Whale", description: "Attribution", logo: "/images/techstack_logos/triple-whale-logo.png" },
            ],
        },
        {
            id: "automation",
            label: "Automation",
            icon: Zap,
            tools: [
                { name: "Zapier", description: <Link href="/services/ai-workflows-automations-services" className="hover:text-[var(--primary)] transition-colors">Workflow Automation</Link>, logo: "/images/ai_automation_logos/zapier-logo.svg" },
                { name: "HubSpot", description: <Link href="/services/ai-workflows-automations-services" className="hover:text-[var(--primary)] transition-colors">CRM Integration</Link>, logo: "/images/ai_automation_logos/hubspot-logo.png" },
                { name: "Shopify", description: <Link href="/services/web-design-development/shopify-development-services" className="hover:text-[var(--primary)] transition-colors">E-commerce Sync</Link>, logo: "/images/techstack_logos/shopify-logo.png" },
                { name: "Supermetrics", description: "Data Pipeline", logo: "/images/techstack_logos/Supermetrics-logo.jpg" },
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
                            backgroundColor: `${tiktokPink}15`,
                            borderColor: `${tiktokPink}40`,
                        }}
                    >
                        <Layers className="w-4 h-4" style={{ color: "var(--accent-pink-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-pink-text)" }}>
                            Our Tech Stack
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Our <span style={{ color: "var(--accent-pink-text)" }}>Tech Stack</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Premium tools for creating viral content and tracking performance.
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
                                        style={{ backgroundColor: `${tiktokPink}15` }}
                                    >
                                        <Icon aria-hidden="true" className="w-6 h-6" style={{ color: "var(--accent-pink-text)" }} />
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
