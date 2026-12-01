"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Layers, Megaphone, Activity, Plug } from "lucide-react";

// Tech Stack redesign (ported from the approved Google Ads Tech Stack, "3
// columns, no tabs"). All tools are visible at once: one card per former tab,
// each listing its tools as rows (logo on a white tile, name, short line).
// Replaced: the 3 tabs with a glowing active tab and cards that lifted and
// grew their logo on hover.
export default function TechStack() {
    // LinkedIn brand color
    const linkedInBlue = "#0a66c2";

    const categories: {
        id: string;
        label: string;
        icon: React.ElementType;
        tools: { name: string; description: string | React.ReactNode; logo: string }[];
    }[] = [
        {
            id: "campaign",
            label: "Campaign Tools",
            icon: Megaphone,
            tools: [
                { name: "LinkedIn Campaign Manager", description: "Ad Management", logo: "/images/performance-marketing-logos/LinkedIn-InBug.png" },
                { name: "LinkedIn Sales Navigator", description: "Prospecting", logo: "/images/performance-marketing-logos/LinkedIn-InBug.png" },
                { name: "Canva", description: <Link href="/services/brand-identity-design" className="hover:text-[var(--primary)] transition-colors">Creative Design</Link>, logo: "/images/brand-identity-design-logos/canva-logo.png" },
                { name: "Figma", description: "Ad Design", logo: "/images/techstack_logos/figma-logo.svg" },
            ],
        },
        {
            id: "analytics",
            label: "Analytics",
            icon: Activity,
            tools: [
                { name: "LinkedIn Insight Tag", description: "Conversion Tracking", logo: "/images/performance-marketing-logos/LinkedIn-InBug.png" },
                { name: "Google Analytics", description: <Link href="/services/seo-services" className="hover:text-[var(--primary)] transition-colors">Traffic Analysis</Link>, logo: "/images/organic_growth_and_seo/google-analytics-logo.webp" },
                { name: "Google Looker Studio", description: "Reporting", logo: "/images/techstack_logos/Google-Looker-Studio-logo.svg" },
                { name: "Supermetrics", description: "Data Pipeline", logo: "/images/techstack_logos/Supermetrics-logo.jpg" },
            ],
        },
        {
            id: "integration",
            label: "Integrations",
            icon: Plug,
            tools: [
                { name: "HubSpot", description: <Link href="/services/ai-workflows-automations-services" className="hover:text-[var(--primary)] transition-colors">CRM Sync</Link>, logo: "/images/ai_automation_logos/hubspot-logo.png" },
                { name: "Salesforce", description: "Lead Routing", logo: "/images/techstack_logos/Salesforce-logo.png" },
                { name: "Zapier", description: <Link href="/services/ai-workflows-automations-services" className="hover:text-[var(--primary)] transition-colors">Automation</Link>, logo: "/images/ai_automation_logos/zapier-logo.svg" },
                { name: "Mailchimp", description: "Email Marketing", logo: "/images/ai_automation_logos/mailchimp-logo.svg" },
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
                            backgroundColor: `${linkedInBlue}15`,
                            borderColor: `${linkedInBlue}40`,
                        }}
                    >
                        <Layers className="w-4 h-4" style={{ color: "var(--accent-linkedin-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-linkedin-text)" }}>
                            Our Tech Stack
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Our <span style={{ color: "var(--accent-linkedin-text)" }}>Tech Stack</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Enterprise-grade tools for LinkedIn advertising success.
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
                                        style={{ backgroundColor: `${linkedInBlue}15` }}
                                    >
                                        <Icon aria-hidden="true" className="w-6 h-6" style={{ color: "var(--accent-linkedin-text)" }} />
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
