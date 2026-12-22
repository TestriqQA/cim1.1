"use client";

import { Award, Globe, CircleDollarSign, Sparkles, UserCheck, ChartColumn, Handshake } from "lucide-react";
import Link from "next/link";

// Why Choose Us, layout C "centred header + 3x2 cards" (Technical SEO set, 1 Dec 2026).
// Centred pill, heading and intro, then six equal cards (md:auto-rows-fr; phone
// cards fit their text) in 3 columns. Hover is calm: the border turns emerald
// and the icon tile fills in; no lift, shadow or glow.
export default function WhyChooseUs() {
    // Content SEO Emerald theme color
    const contentEmerald = "#5c359a";

    // Icons by meaning (they were Sparkles, Globe, Zap, Database, UserCheck and
    // Search): proven portfolio = Award, international reach = Globe (kept),
    // ROI = CircleDollarSign, AI Overviews = Sparkles (AI), subject experts =
    // UserCheck (kept), data-driven = ChartColumn.
    const benefits = [
        {
            icon: Award,
            title: "Proven EEAT Portfolio",
            description: <>Managed enterprise-scale projects with rigorously tested delivery on <Link href="/services/seo-services/technical-seo-services" className="underline underline-offset-2 hover:text-[var(--accent-green-text)] transition-colors">technical content</Link>.</>,
        },
        {
            icon: Globe,
            title: "Global Strategy, Local Reach",
            description: <>Expertise in SEO content for <Link href="/services/seo-services/local-seo-services" className="underline underline-offset-2 hover:text-[var(--accent-green-text)] transition-colors">local business landing pages</Link> across US, EU, and India.</>,
        },
        {
            icon: CircleDollarSign,
            title: "ROI-First Mindset",
            description: <>Clients see an average lift in <Link href="/services/performance-marketing" className="underline underline-offset-2 hover:text-[var(--accent-green-text)] transition-colors">MQLs</Link> within 6 months of execution.</>,
        },
        {
            icon: Sparkles,
            title: "Future-Proof Content",
            description: <>Optimized for <Link href="/blog/ai-citations-guide-2026" className="underline underline-offset-2 hover:text-[var(--accent-green-text)] transition-colors">AI Overviews</Link> with semantic richness and direct answer formatting.</>,
        },
        {
            icon: UserCheck,
            title: "Subject Matter Experts",
            description: <>We match you with <Link href="/about" className="underline underline-offset-2 hover:text-[var(--accent-green-text)] transition-colors">industry-specific SMEs</Link> ensuring lasting authority.</>,
        },
        {
            icon: ChartColumn,
            title: "Data-Driven Strategy",
            description: <>Every word aligns with deep user intent and <Link href="/services/seo-services" className="underline underline-offset-2 hover:text-[var(--accent-green-text)] transition-colors">2026 EEAT guidelines</Link>.</>,
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--background)", borderColor: "#555555" }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                {/* Centred header */}
                <div className="text-center mb-10 md:mb-12">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${contentEmerald}15`,
                            borderColor: `${contentEmerald}40`,
                        }}
                    >
                        {/* The page's own pill kept: "Why Partner With Us" with Handshake (partnership). */}
                        <Handshake className="w-4 h-4" style={{ color: "var(--accent-green-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-green-text)" }}>
                            Why Partner With Us
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Why Partner with <span style={{ color: "var(--accent-green-text)" }}>Cinute InfoMedia?</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                        Transform your content into a non-stop lead engine. We don&apos;t just track rankings; we track your bottom line.
                    </p>

                    {/* The vague stats "High volume / Words Written" and "Significant /
                        Revenue Driven" were removed (Technical SEO set, 1 Dec 2026: no
                        stat without a real figure). */}
                </div>

                {/* Six equal cards, 3 per row on desktop. */}
                <div className="grid md:auto-rows-fr md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {benefits.map((benefit) => {
                        const Icon = benefit.icon;
                        return (
                            <div
                                key={benefit.title}
                                className="group h-full p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-(--rd-brand-text)/60"
                                style={{ backgroundColor: "var(--card-bg)" }}
                            >
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-[#6b41a3]/15 text-[var(--accent-green-text)] transition-colors duration-300 motion-reduce:transition-none group-hover:bg-[#6b41a3] group-hover:text-white">
                                    <Icon className="w-6 h-6" aria-hidden="true" />
                                </div>
                                <h3 className="text-lg md:text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
                                    {benefit.title}
                                </h3>
                                <p className="leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                                    {benefit.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
