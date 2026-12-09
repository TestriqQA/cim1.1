"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Layers, Palette, Target, Activity } from "lucide-react";

// Tech Stack redesign (matches the approved Google Ads Tech Stack, 1 Dec 2026):
// one card per category, all tools visible, no tabs. Logos sit on white tiles,
// so the old dark:invert flags are gone (they would turn the X mark white on
// white). Tool fixes: Google Analytics 4 now uses the GA4 logo (it showed the
// Google Ads logo); Moat (Oracle) removed (Oracle shut down Oracle Advertising,
// Moat included, in September 2024).
export default function TechStack() {

    const categories: {
        id: string;
        label: string;
        icon: React.ElementType;
        tools: { name: string; description: string | React.ReactNode; logo: string }[];
    }[] = [
        {
            id: "creative",
            label: "Creative Studio",
            icon: Palette,
            tools: [
                { name: "X Ad Composer", description: "Native Ad Creation", logo: "/images/techstack_logos/X-logo-hero-image.png" },
                { name: "Creative Studio", description: <Link href="/services/brand-identity-design" className="hover:text-[var(--primary)] transition-colors">Visual Design</Link>, logo: "/images/techstack_logos/X-logo-hero-image.png" },
                { name: "Adobe Premiere", description: <Link href="/services/social-media-marketing-services/video-marketing-agency" className="hover:text-[var(--primary)] transition-colors">Video Editing</Link>, logo: "/images/techstack_logos/Adobe-Premiere-logo.png" },
            ],
        },
        {
            id: "targeting",
            label: "Audience & Targeting",
            icon: Target,
            tools: [
                { name: "Keyword Targeting", description: "Contextual Reach", logo: "/images/techstack_logos/X-logo-hero-image.png" },
                { name: "Follower Lookalikes", description: "Audience Expansion", logo: "/images/techstack_logos/X-logo-hero-image.png" },
                { name: "Conversation Targeting", description: "Topic Based", logo: "/images/techstack_logos/X-logo-hero-image.png" },
            ],
        },
        {
            id: "analytics",
            label: "Measurement",
            icon: Activity,
            tools: [
                { name: "X Pixel", description: <Link href="/services/performance-marketing" className="hover:text-[var(--primary)] transition-colors">Conversion Tracking</Link>, logo: "/images/techstack_logos/X-logo-hero-image.png" },
                { name: "Google Analytics 4", description: <Link href="/blog/data-analytics-insights-action" className="hover:text-[var(--primary)] transition-colors">Cross-Channel</Link>, logo: "/images/organic_growth_and_seo/google-analytics-logo.webp" },
            ],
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
                <div className="text-center mb-10 md:mb-12">
                    {/* Section pill (every section gets one), the standard Tech Stack icon. */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: "color-mix(in srgb, var(--foreground) 8%, transparent)",
                            borderColor: "color-mix(in srgb, var(--foreground) 22%, transparent)",
                        }}
                    >
                        <Layers className="w-4 h-4" style={{ color: "var(--foreground)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                            Our Tech Stack
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
                        Tech Infrastructure
                    </h2>
                    <p className="text-lg mx-auto max-w-lg" style={{ color: "var(--secondary-text)" }}>
                        Tools to craft, target, and measure your viral campaigns.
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
                                        style={{ backgroundColor: "color-mix(in srgb, var(--foreground) 8%, transparent)" }}
                                    >
                                        <Icon aria-hidden="true" className="w-6 h-6" style={{ color: "var(--foreground)" }} />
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
