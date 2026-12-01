"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Layers, Settings2, Palette, BarChart2 } from "lucide-react";

// Tech Stack redesign, as on Google Ads: all tools visible at once, one card
// per category (each former tab), tools as rows (logo on a white tile, name,
// short line). Replaced: the 3 tabs with a glowing active tab and logo cards
// that lifted, grew and tilted on hover.
export default function TechStack() {
    // Meta brand colors
    const metaBlue = "#1877f2";

    const categories: {
        id: string;
        label: string;
        icon: React.ElementType;
        tools: { name: string; description: string | React.ReactNode; logo: string }[];
    }[] = [
        {
            id: "management",
            label: "Campaign Management",
            icon: Settings2,
            tools: [
                { name: "Meta Ads Manager", description: "Campaign Control", logo: "/images/techstack_logos/Meta-Ads-Manager-logo.png" },
                { name: "Meta Business Suite", description: "Unified Management", logo: "/images/performance-marketing-logos/meta-ads-logo.png" },
                { name: "HubSpot", description: <Link href="/services/ai-workflows-automations-services" className="hover:text-[var(--primary)] transition-colors">CRM Integration</Link>, logo: "/images/ai_automation_logos/hubspot-logo.png" },
                { name: "Zapier", description: "Workflow Automation", logo: "/images/ai_automation_logos/zapier-logo.svg" },
            ],
        },
        {
            id: "creative",
            label: "Creative Tools",
            icon: Palette,
            tools: [
                { name: "Canva", description: <Link href="/services/brand-identity-design" className="hover:text-[var(--primary)] transition-colors">Design Creation</Link>, logo: "/images/brand-identity-design-logos/canva-logo.png" },
                { name: "CapCut", description: "Video Editing", logo: "/images/techstack_logos/Capcut-logo.png" },
                { name: "Figma", description: "Design System", logo: "/images/techstack_logos/figma-logo.svg" },
                { name: "Midjourney", description: "AI Imagery", logo: "/images/techstack_logos/Midjourney-logo.png" },
            ],
        },
        {
            id: "analytics",
            label: "Analytics & Reporting",
            icon: BarChart2,
            tools: [
                { name: "Meta Pixel", description: "Conversion Tracking", logo: "/images/performance-marketing-logos/meta-ads-logo.png" },
                { name: "Google Analytics", description: <Link href="/services/seo-services" className="hover:text-[var(--primary)] transition-colors">Web Analytics</Link>, logo: "/images/organic_growth_and_seo/google-analytics-logo.webp" },
                { name: "Triple Whale", description: "Attribution", logo: "/images/techstack_logos/triple-whale-logo.png" },
                { name: "Northbeam", description: "MMM Analytics", logo: "/images/techstack_logos/Northbeam-logo.png" },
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
                            backgroundColor: `${metaBlue}15`,
                            borderColor: `${metaBlue}40`,
                        }}
                    >
                        <Layers className="w-4 h-4" style={{ color: "var(--accent-meta-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-meta-text)" }}>
                            Our Tech Stack
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Our <span style={{ color: "var(--accent-meta-text)" }}>Tech Stack</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Premium tools for campaign management, creative production, and analytics.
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
                                        style={{ backgroundColor: `${metaBlue}15` }}
                                    >
                                        <Icon aria-hidden="true" className="w-6 h-6" style={{ color: "var(--accent-meta-text)" }} />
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
