"use client";

import { Award, TrendingUp, Users, BarChart3, Zap, Trophy, Eye } from "lucide-react";
import Link from "next/link";

export default function WhyChooseUs() {
    // Google Ads brand colors
    const googleBlue = "#4285f4";

    const benefits = [
        {
            id: 1,
            icon: Award,
            title: "Google Premier Partner",
            description: "Top 3% of Google Partners with dedicated support and early access to betas.",
            highlight: "Certified Experts",
        },
        {
            id: 2,
            icon: TrendingUp,
            title: "Proven Track Record",
            description: "Strong average ROAS across our campaign portfolio in diverse industries.",
            // Was "500% Avg ROAS", a figure that could not be verified (user left it
            // to me, 1 Dec 2026); the card's own text says "strong average ROAS".
            highlight: "Proven Results",
        },
        {
            id: 3,
            icon: Eye,
            title: "Transparent Reporting",
            description: "Real-time dashboards with full visibility into spend, performance, and ROI.",
            highlight: "Full Transparency",
        },
        {
            id: 4,
            icon: Zap,
            title: "Fast Implementation",
            description: "Campaigns live within 5-7 days with proper tracking and optimization ready.",
            highlight: "Quick Launch",
        },
        {
            id: 5,
            icon: Users,
            title: "Dedicated Team",
            description: "A dedicated strategist, designer, and data analyst assigned to your account.",
            highlight: "Expert Team",
        },
        {
            id: 6,
            icon: BarChart3,
            title: <Link href="/blog/data-analytics-insights-action" className="hover:text-[var(--primary)] transition-colors">Data-Driven Decisions</Link>,
            description: "Every optimization backed by data, not guesswork. Weekly iteration cycles.",
            highlight: "Analytics First",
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
                            backgroundColor: `${googleBlue}15`,
                            borderColor: `${googleBlue}40`,
                        }}
                    >
                        <Trophy className="w-4 h-4" style={{ color: "var(--accent-google-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-google-text)" }}>
                            Why Choose Us
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Why Choose <span style={{ color: "var(--accent-google-text)" }}>Us</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Partner with a team that delivers measurable results.
                    </p>
                </div>

                {/* Light feature grid (user, 1 Dec 2026: "redesign Why Choose Us,
                    something simple and good"; chose A). No boxes: the six items sit
                    on the section background, split by 1px lines (the grid's gap
                    shows the border colour behind them). Each item: icon tile, its
                    highlight as a small blue label (was a badge shown only on hover),
                    title, description. Removed: the 3D tilt + shadow, the hover-only
                    badge and the green "Included" tick on every card. */}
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
                                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[#1a56c4]"
                                    style={{ backgroundColor: `${googleBlue}15` }}
                                >
                                    <Icon aria-hidden="true" className="w-6 h-6 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: "var(--accent-google-text)" }} />
                                </div>
                                <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--accent-google-text)" }}>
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
