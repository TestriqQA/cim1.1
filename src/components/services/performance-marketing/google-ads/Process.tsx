"use client";

import { Search, BarChart, Settings, Target, TrendingUp, Rocket, Workflow } from "lucide-react";
import Link from "next/link";

export default function Process() {
    // Google Ads brand colors
    const googleBlue = "#4285f4";

    const steps = [
        {
            id: 1,
            icon: Search,
            title: "Account Audit",
            description: "Deep-dive analysis of your current Google Ads account, identifying waste and opportunities.",
            details: ["Quality Score analysis", "Wasted spend audit", "Competitor analysis"],
        },
        {
            id: 2,
            icon: Target,
            title: <Link href="/blog/digital-marketing-strategy-planning-to-execution" className="hover:text-[var(--primary)] transition-colors">Strategy Development</Link>,
            description: "Custom campaign strategy aligned with your business goals and budget.",
            details: ["Keyword research", "Audience segmentation", "Budget allocation"],
        },
        {
            id: 3,
            icon: Settings,
            title: "Campaign Setup",
            description: "Expert implementation with proper structure, tracking, and conversion setup.",
            details: ["Campaign architecture", "Ad copy creation", "Conversion tracking"],
        },
        {
            id: 4,
            icon: Rocket,
            title: "Launch & Monitor",
            description: "Controlled launch with real-time monitoring and initial optimization.",
            details: ["Bid management", "Budget pacing", "Performance monitoring"],
        },
        {
            id: 5,
            icon: TrendingUp,
            title: "Optimize & Scale",
            description: "Continuous optimization based on data to improve ROAS and scale winners.",
            details: ["A/B testing", "Bid automation", "Audience expansion"],
        },
        {
            id: 6,
            icon: BarChart,
            title: <Link href="/blog/data-analytics-insights-action" className="hover:text-[var(--primary)] transition-colors">Report & Iterate</Link>,
            description: "Transparent reporting with actionable insights and strategic recommendations.",
            details: ["Weekly reports", "Monthly reviews", "Quarterly strategy"],
        },
    ];

    return (
        <section
            id="process"
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--card-bg)", borderColor: "#555555" }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                {/* Header */}
                <div className="text-center mb-10 md:mb-12">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6"
                        style={{
                            backgroundColor: `${googleBlue}15`,
                            borderColor: `${googleBlue}40`,
                        }}
                    >
                        <Workflow className="w-4 h-4" style={{ color: "var(--accent-google-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-google-text)" }}>
                            Our Process
                        </span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        How We <span style={{ color: "var(--accent-google-text)" }}>Work</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        A proven 6-step methodology for Google Ads success.
                    </p>
                </div>

                {/* Numbered step grid (user, 1 Dec 2026: "redesign Process, something
                    simple and good"; chose A). Replaces the zig-zag timeline, where
                    every desktop card filled one half and left the other half empty.
                    Each card: step number and icon on one line, title, description
                    (flex-1) and the 3 details as chips on the bottom line. Hover is
                    calm, as on Our Service: blue border, icon tile fills. Cards in a
                    row share its height; phone cards fit their text. */}
                <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {steps.map((step) => {
                        const Icon = step.icon;
                        return (
                            <li
                                key={step.id}
                                className="group h-full flex flex-col p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-(--rd-brand-text)/60"
                                style={{ backgroundColor: "var(--background)" }}
                            >
                                <div className="flex items-center justify-between mb-5">
                                    <span className="text-4xl font-bold leading-none tabular-nums" style={{ color: "var(--accent-google-text)" }}>
                                        <span className="sr-only">Step </span>
                                        {String(step.id).padStart(2, "0")}
                                    </span>
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[#1a56c4]"
                                        style={{ backgroundColor: `${googleBlue}15` }}
                                    >
                                        <Icon aria-hidden="true" className="w-6 h-6 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: "var(--accent-google-text)" }} />
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
                                    {step.title}
                                </h3>
                                <p className="leading-relaxed mb-5 flex-1" style={{ color: "var(--secondary-text)" }}>
                                    {step.description}
                                </p>
                                <ul className="flex flex-wrap gap-2">
                                    {step.details.map((detail) => (
                                        <li
                                            key={detail}
                                            className="px-3 py-1 rounded-full text-xs font-medium border"
                                            style={{
                                                borderColor: `${googleBlue}40`,
                                                color: "var(--accent-google-text)",
                                                backgroundColor: `${googleBlue}10`,
                                            }}
                                        >
                                            {detail}
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}
