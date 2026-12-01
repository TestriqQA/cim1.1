"use client";

import Link from "next/link";
import { Award, TrendingUp, Users, Zap, BarChart3, Trophy, Eye } from "lucide-react";

export default function WhyChooseUs() {
    // Meta brand colors
    const metaBlue = "#1877f2";

    const benefits = [
        {
            id: 1,
            icon: Award,
            title: "Meta Business Partner",
            description: "Certified partner with direct access to Meta support and beta features.",
            stat: "Certified Partner",
        },
        {
            id: 2,
            icon: TrendingUp,
            title: "Proven Results",
            description: "Average strong ROAS across our e-commerce and lead gen campaigns.",
            stat: "Strong ROAS",
        },
        {
            id: 3,
            icon: Eye,
            title: "Full Transparency",
            description: "Real-time reporting dashboards with complete visibility into spend and performance.",
            stat: "24/7 Access",
        },
        {
            id: 4,
            icon: Zap,
            title: "Creative Excellence",
            description: "In-house creative team producing high-converting ads for every format.",
            stat: "Our Creatives",
        },
        {
            id: 5,
            icon: Users,
            title: "Dedicated Team",
            description: "A strategist, creative designer, and data analyst assigned to your account.",
            stat: "3-Person Team",
        },
        {
            id: 6,
            icon: BarChart3,
            title: <Link href="/blog/data-analytics-insights-action" className="hover:text-[var(--primary)] transition-colors">Data-Driven</Link>,
            description: "Every decision backed by data. Weekly optimization cycles for continuous improvement.",
            // Was "100+ Data Points", a figure that could not be verified; same
            // neutral label as the Google Ads page.
            stat: "Analytics First",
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
                            backgroundColor: `${metaBlue}15`,
                            borderColor: `${metaBlue}40`,
                        }}
                    >
                        <Trophy className="w-4 h-4" style={{ color: "var(--accent-meta-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-meta-text)" }}>
                            Why Choose Us
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Why Choose <span style={{ color: "var(--accent-meta-text)" }}>Us</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Partner with certified experts who deliver measurable results.
                    </p>
                </div>

                {/* Light feature grid, as on Google Ads: no boxes, the six items
                    split by 1px lines (the grid's gap shows the border colour).
                    Each item: icon tile, its stat as a small blue label (was a
                    floating badge that changed on hover), title, description.
                    Removed: the lift, scale and shadow, the spinning icon, the
                    "Included" tick on every card and the bottom gradient bar. */}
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
                                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[#1462cc]"
                                    style={{ backgroundColor: `${metaBlue}15` }}
                                >
                                    <Icon aria-hidden="true" className="w-6 h-6 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: "var(--accent-meta-text)" }} />
                                </div>
                                <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--accent-meta-text)" }}>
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
