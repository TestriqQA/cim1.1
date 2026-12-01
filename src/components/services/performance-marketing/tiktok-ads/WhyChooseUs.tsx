"use client";

import Link from "next/link";
import { Award, TrendingUp, Users, Zap, BarChart3, Trophy, Eye } from "lucide-react";

export default function WhyChooseUs() {
    // TikTok brand color
    const tiktokPink = "#ff0050";

    const benefits = [
        {
            id: 1,
            icon: Award,
            title: "TikTok Partner",
            description: "Certified TikTok Marketing Partner with platform expertise.",
            highlight: "Certified",
        },
        {
            id: 2,
            icon: TrendingUp,
            title: "Viral Expertise",
            description: "We know what makes content pop on TikTok's algorithm.",
            highlight: "High View Volume",
        },
        {
            id: 3,
            icon: Eye,
            title: "Full Transparency",
            description: "Real-time dashboards with complete visibility into performance.",
            highlight: "24/7 Access",
        },
        {
            id: 4,
            icon: Zap,
            title: "Creative First",
            description: "In-house creative team producing scroll-stopping content.",
            highlight: "High Output",
        },
        {
            id: 5,
            icon: Users,
            title: "Gen Z Experts",
            description: "We understand the audience that lives on TikTok.",
            highlight: "Native Team",
        },
        {
            id: 6,
            icon: BarChart3,
            title: <Link href="/blog/data-analytics-insights-action" className="hover:text-[var(--primary)] transition-colors">Data-Driven</Link>,
            description: "Every decision backed by real performance data and trends.",
            highlight: "Weekly Reports",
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
                    {/* Badge */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${tiktokPink}15`,
                            borderColor: `${tiktokPink}40`,
                        }}
                    >
                        <Trophy className="w-4 h-4" style={{ color: "var(--accent-pink-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-pink-text)" }}>
                            Why Choose Us
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Why Choose <span style={{ color: "var(--accent-pink-text)" }}>Us</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Partner with TikTok experts who understand viral content.
                    </p>
                </div>

                {/* Light feature grid (as on Google Ads). No boxes: the six items
                    sit on the section background, split by 1px lines (the grid's
                    gap shows the border colour behind them). Each item: icon tile,
                    its stat as a small pink label (was a corner badge that filled
                    on hover), title, description. Removed: the 3D tilt + glow
                    shadow, the icon bounce, the "Included" tick on every card and
                    the bottom gradient line. */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--border-color)]">
                    {benefits.map((benefit) => {
                        const Icon = benefit.icon;
                        return (
                            <div
                                key={benefit.id}
                                className="group p-6 md:p-8"
                                style={{ backgroundColor: "var(--background)" }}
                            >
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[#d6004a]"
                                    style={{ backgroundColor: `${tiktokPink}15` }}
                                >
                                    <Icon aria-hidden="true" className="w-6 h-6 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: "var(--accent-pink-text)" }} />
                                </div>
                                <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--accent-pink-text)" }}>
                                    {benefit.highlight}
                                </p>
                                <h3 className="text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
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
