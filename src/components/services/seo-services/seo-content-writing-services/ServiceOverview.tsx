"use client";

import { useState } from "react";
import {
    Network,
    PenLine,
    SlidersHorizontal,
    MousePointerClick,
    ClipboardCheck,
    RefreshCw,
    LayoutGrid,
} from "lucide-react";
import Link from "next/link";

export default function ServiceOverview() {
    const [hoveredCard, setHoveredCard] = useState<number | null>(null);

    // Content SEO Emerald theme color
    const contentEmerald = "#10b981";

    const services = [
        // Icons by meaning (Technical SEO set, 1 Dec 2026): strategy / topic
        // clusters = Network (they were Search), writing = PenLine (PenTool is the
        // hero pill's icon), optimization = SlidersHorizontal (was Target),
        // conversion copywriting = MousePointerClick (was RefreshCw), audit =
        // ClipboardCheck (was Users), refresh = RefreshCw (was BarChart).
        {
            icon: Network,
            title: <Link href="/services/seo-services" className="hover:underline">SEO Content Strategy</Link>,
            description: "Topic clusters, gap analysis, and 2026 trend forecasting for dominant topical authority.",
            color: contentEmerald,
        },
        {
            icon: PenLine,
            title: "SEO Content Writing Services",
            description: "High-EEAT, long-form articles with data-driven insights driving sustained traffic growth.",
            color: "#3B82F6",
        },
        {
            icon: SlidersHorizontal,
            title: <Link href="/services/seo-services/on-page-seo-services" className="hover:underline">Content Optimization Services</Link>,
            description: "Metadata refresh, internal link audits, and LSI integration for 50%+ rank recovery.",
            color: "#F59E0B",
        },
        {
            icon: MousePointerClick,
            title: "SEO Copywriting Agency",
            description: <>Conversion-focused <Link href="/services/web-design-development/landing-pages" className="underline underline-offset-2 hover:text-[var(--accent-violet-text)] transition-colors">landing pages</Link> elevating CTR by 20% and conversion by 15%.</>,
            color: "#8B5CF6",
        },
        {
            icon: ClipboardCheck,
            title: <Link href="/services/seo-services/technical-seo-services" className="hover:underline">SEO Content Audit</Link>,
            description: "Technical readiness and EEAT scoring to identify high-ROI low-hanging fruits.",
            color: "#EC4899",
        },
        {
            icon: RefreshCw,
            title: <Link href="/services/seo-services/on-page-seo-services" className="hover:underline">SEO Content Refresh</Link>,
            description: "Post-2025 algorithm alignment and stat updates to maintain AI-overview leadership.",
            color: "#06B6D4",
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden transition-colors duration-300 border-t"
            style={{
                backgroundColor: "var(--background)",
                borderColor: "#555555"
            }}
        >
            {/* Animated background elements */}

            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                {/* Header */}
                <div className="text-center mb-10 md:mb-12">
                    {/* Section pill (Technical SEO set, 1 Dec 2026): sentence case with
                        the standard Our Service icon (it was an uppercase "ELITE SEO
                        CONTENT AGENCY" with no icon, repeating the heading). */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${contentEmerald}10`,
                            borderColor: `${contentEmerald}30`,
                        }}
                    >
                        <LayoutGrid className="w-4 h-4" style={{ color: "var(--accent-green-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-green-text)" }}>
                            Our Service
                        </span>
                    </div>
                    <h2
                        className="text-3xl md:text-5xl font-bold mb-6 leading-tight"
                        style={{ color: "var(--foreground)" }}
                    >
                        Elite SEO Content Agency for <span style={{ color: "var(--accent-green-text)" }}>Global Market Leaders</span>
                    </h2>
                    <p
                        className="text-lg md:text-xl max-w-4xl mx-auto leading-relaxed"
                        style={{ color: "var(--secondary-text)" }}
                    >
                        In the post-December 2025 Google core update era, &quot;content is king&quot; is an understatement. Today, content relevance and authority are the only currencies that matter. At Cinute InfoMedia, we don&apos;t just write; we architect search engine friendly content that bridges the gap between AI-driven search intent and human experience.
                        <br /><br />
                        Our SEO content strategy is rooted in deep user intent analysis, ensuring every word aligns with the specific needs of your audience whether they are in the US, EU, or APAC. From SEO copywriting agency excellence to complex topic clusters SEO, we deliver the technical depth and creative flair required to dominate the SERPs in 2026.
                    </p>
                </div>

                {/* Services Grid */}
                {/* md:auto-rows-fr: one card size wherever cards sit side by side;
                    phone cards fit their text (Technical SEO set, 1 Dec 2026). */}
                <div className="grid md:auto-rows-fr md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, idx) => {
                        const Icon = service.icon;
                        const isHovered = hoveredCard === idx;

                        return (
                            <div
                                key={idx}
                                className="group"
                                onMouseEnter={() => setHoveredCard(idx)}
                                onMouseLeave={() => setHoveredCard(null)}
                            >
                                {/* Hover (Technical SEO set, 1 Dec 2026): the gradient fade,
                                    the tile turning round and rotating, and its coloured shadow
                                    are removed. The border and tile take the card colour; the
                                    lift stays. */}
                                <div
                                    className={`
                                        relative p-6 md:p-8 rounded-3xl border transition-all duration-500 overflow-hidden h-full
                                        ${isHovered ? "-translate-y-2" : ""}
                                    `}
                                    style={{
                                        borderColor: isHovered ? service.color : "var(--border-color)",
                                        backgroundColor: "var(--card-bg)"
                                    }}
                                >
                                    {/* Icon container */}
                                    <div className="relative mb-6">
                                        <div
                                            className="w-16 h-16 rounded-2xl flex items-center justify-center transition-colors duration-500"
                                            style={{
                                                backgroundColor: isHovered ? service.color : "var(--background)",
                                            }}
                                        >
                                            <Icon
                                                aria-hidden="true"
                                                className="w-8 h-8 transition-colors duration-500"
                                                style={{
                                                    color: isHovered ? "white" : "var(--foreground)",
                                                }}
                                            />
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <h3
                                        className="text-xl font-bold mb-3 transition-colors duration-300"
                                        style={{ color: "var(--foreground)" }}
                                    >
                                        {service.title}
                                    </h3>
                                    <p
                                        className="leading-relaxed"
                                        style={{ color: "var(--secondary-text)" }}
                                    >
                                        {service.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
