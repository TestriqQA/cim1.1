"use client";

import Link from "next/link";
import { Award, TrendingUp, Users, Zap, BarChart3, Trophy, Handshake } from "lucide-react";

export default function WhyChooseUs() {
    // LinkedIn brand color
    const linkedInBlue = "#0a66c2";

    const benefits = [
        {
            id: 1,
            icon: Award,
            title: "LinkedIn Partner",
            description: "Certified LinkedIn Marketing Partner with direct platform support.",
            stat: "Certified",
        },
        {
            id: 2,
            icon: TrendingUp,
            title: "B2B Specialists",
            description: "Focused exclusively on B2B LinkedIn advertising.",
            stat: "B2B Focus",
        },
        {
            id: 3,
            icon: Handshake,
            title: "Enterprise Experience",
            description: "Managed campaigns for large enterprises and high-growth startups.",
            stat: "Trusted Clients",
        },
        {
            id: 4,
            icon: Zap,
            title: "Fast Results",
            description: "Campaigns live within 7 days with full tracking setup.",
            // Was "7-Day Launch": a specific promise in a label (same rule as
            // Google Ads' "500% Avg ROAS"). The description still says 7 days.
            stat: "Quick Launch",
        },
        {
            id: 5,
            icon: Users,
            title: "Dedicated Team",
            description: "A B2B strategist and creative designer on every account.",
            stat: "Expert Team",
        },
        {
            id: 6,
            icon: BarChart3,
            title: <Link href="/blog/data-analytics-insights-action" className="hover:text-[var(--primary)] transition-colors">Transparent Reporting</Link>,
            description: "Weekly reports with full visibility into leads and pipeline.",
            stat: "Real-Time Data",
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
                            backgroundColor: `${linkedInBlue}15`,
                            borderColor: `${linkedInBlue}40`,
                        }}
                    >
                        <Trophy className="w-4 h-4" style={{ color: "var(--accent-linkedin-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-linkedin-text)" }}>
                            Why Choose Us
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Why Choose <span style={{ color: "var(--accent-linkedin-text)" }}>Us</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        B2B advertising expertise that delivers qualified leads.
                    </p>
                </div>

                {/* Light feature grid (ported from the approved Google Ads Why
                    Choose Us). No boxes: the six items sit on the section
                    background, split by 1px lines (the grid's gap shows the border
                    colour behind them). Each item: icon tile, its stat as a small
                    blue label (was a corner badge that jumped on hover), title,
                    description. Removed: the lift + shadow, the shine sweep, the
                    spinning icon and the "Included" tick on every card. */}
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
                                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[#0a66c2]"
                                    style={{ backgroundColor: `${linkedInBlue}15` }}
                                >
                                    <Icon aria-hidden="true" className="w-6 h-6 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: "var(--accent-linkedin-text)" }} />
                                </div>
                                <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--accent-linkedin-text)" }}>
                                    {benefit.stat}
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
