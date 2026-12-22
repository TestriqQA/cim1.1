"use client";

import { Award, ChartColumn, ShieldCheck, FileChartColumn, Languages, Target, Trophy } from "lucide-react";
import Link from "next/link";

// Why Choose Us, layout C "centred header + 3x2 cards" (Technical SEO set, 30 Nov 2026).
// Centred pill, heading and intro, then six equal cards (md:auto-rows-fr; phone cards fit their text) in
// 3 columns. Hover is calm: the border turns
// green and the icon tile fills in; no lift, shadow or glow.
export default function WhyChooseUs() {
    // SEO Green theme color
    const seoGreen = "#5c359e";

    // Icons by meaning (they used to be CheckCircle, TrendingUp, Target, Award,
    // Clock, Users, which mostly didn't match the titles): experience = Award,
    // data = ChartColumn, white-hat / safe = ShieldCheck, reporting =
    // FileChartColumn, multilingual = Languages, ROI focus = Target.
    const benefits = [
        {
            icon: Award,
            title: "Deep Combined Experience",
            description: "Our strategists have survived every major Google algorithm update.",
        },
        {
            icon: ChartColumn,
            title: "Data-Driven Methodology",
            description: "Decisions based on conversion metrics, not just vanity traffic.",
        },
        {
            icon: ShieldCheck,
            title: "No Black-Hat Shortcuts",
            description: "We build sustainable authority that withstands the 2026 Core Updates.",
        },
        {
            icon: FileChartColumn,
            title: "Transparent Reporting",
            description: "See exactly how your On-page SEO cost translates into bottom-line revenue.",
        },
        {
            icon: Languages,
            title: "Global/Multilingual Support",
            description: "Optimizing for US, EU, and APAC markets with proper hreflang implementation.",
        },
        {
            icon: Target,
            title: "ROI-First Focus",
            description: "We prioritize the 20% of optimizations that drive 80% of your traffic growth.",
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
                            backgroundColor: `${seoGreen}15`,
                            borderColor: `${seoGreen}40`,
                        }}
                    >
                        <Trophy className="w-4 h-4" style={{ color: seoGreen }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-green-text)" }}>
                            Why Choose Us
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Global Expertise. Local Impact. <span style={{ color: "var(--accent-green-text)" }}>Proven ROI.</span>
                    </h2>
                    <p className="text-lg max-w-3xl mx-auto leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                        Why <strong><Link href="/contact" className="hover:underline underline underline-offset-2">hire an on-page SEO expert</Link></strong> from our team? Because we deliver results, not just reports.
                    </p>

                    {/* The two vague stats ("Deep / Combined Expertise", "Sustainable /
                        Organic Results") were removed (user, 30 Nov 2026). */}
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
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-[#6b41a3]/15 text-(--rd-brand-text) transition-colors duration-300 motion-reduce:transition-none group-hover:bg-[#6b41a3] group-hover:text-white">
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
