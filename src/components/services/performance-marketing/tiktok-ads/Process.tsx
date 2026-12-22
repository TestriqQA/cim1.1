"use client";

import Link from "next/link";
import { Search, Target, Palette, Rocket, BarChart, RefreshCw, Workflow } from "lucide-react";

export default function Process() {
    // TikTok brand color
    const tiktokPink = "#ff0050";

    const steps = [
        {
            id: 1,
            icon: Search,
            title: "Discovery & Research",
            description: "Analyze your brand, audience, and trending content opportunities on TikTok.",
            deliverables: ["Trend analysis", "Competitor audit", "Audience insights"],
        },
        {
            id: 2,
            icon: Target,
            title: <Link href="/blog/digital-marketing-strategy-planning-to-execution" className="hover:text-[var(--primary)] transition-colors">Strategy Development</Link>,
            description: "Build a content and targeting strategy aligned with TikTok best practices.",
            deliverables: ["Content pillars", "Targeting plan", "Budget allocation"],
        },
        {
            id: 3,
            icon: Palette,
            title: <Link href="/services/brand-identity-design" className="hover:text-[var(--primary)] transition-colors">Creative Production</Link>,
            description: "Produce thumb-stopping video content optimized for TikTok's format.",
            deliverables: ["Video ads", "Spark ads", "UGC briefs"],
        },
        {
            id: 4,
            icon: Rocket,
            title: "Campaign Launch",
            description: "Launch campaigns with proper pixel setup and event tracking.",
            deliverables: ["Pixel setup", "Events API", "Campaign structure"],
        },
        {
            id: 5,
            icon: BarChart,
            title: "Optimize & Test",
            description: "A/B test creatives, audiences, and bids for maximum performance.",
            deliverables: ["Creative testing", "Audience testing", "Bid optimization"],
        },
        {
            id: 6,
            icon: RefreshCw,
            title: "Scale & Report",
            description: "Scale winners and deliver transparent performance reports.",
            deliverables: ["Budget scaling", "Weekly reports", "Trend updates"],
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
                            backgroundColor: `${tiktokPink}15`,
                            borderColor: `${tiktokPink}40`,
                        }}
                    >
                        <Workflow className="w-4 h-4" style={{ color: "var(--accent-pink-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-pink-text)" }}>
                            Our Process
                        </span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        How We <span style={{ color: "var(--accent-pink-text)" }}>Work</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        A proven 6-step process for TikTok Ads success.
                    </p>
                </div>

                {/* Numbered step grid (as on Google Ads). Replaces the zig-zag
                    timeline (gradient centre line, ping on hover, half-empty rows).
                    Each card: step number and icon on one line, title, description
                    (flex-1) and the 3 deliverables as chips on the bottom line.
                    Hover is calm: pink border, icon tile fills (white 5.3:1). */}
                <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {steps.map((step) => {
                        const Icon = step.icon;
                        return (
                            <li
                                key={step.id}
                                className="group h-full flex flex-col p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-(--rd-accent)/60"
                                style={{ backgroundColor: "var(--background)" }}
                            >
                                <div className="flex items-center justify-between mb-5">
                                    <span className="text-4xl font-bold leading-none tabular-nums" style={{ color: "var(--accent-pink-text)" }}>
                                        <span className="sr-only">Step </span>
                                        {String(step.id).padStart(2, "0")}
                                    </span>
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[#d6004a]"
                                        style={{ backgroundColor: `${tiktokPink}15` }}
                                    >
                                        <Icon aria-hidden="true" className="w-6 h-6 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: "var(--accent-pink-text)" }} />
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
                                    {step.title}
                                </h3>
                                <p className="leading-relaxed mb-5 flex-1" style={{ color: "var(--secondary-text)" }}>
                                    {step.description}
                                </p>
                                <ul className="flex flex-wrap gap-2">
                                    {step.deliverables.map((item) => (
                                        <li
                                            key={item}
                                            className="px-3 py-1 rounded-full text-xs font-medium border"
                                            style={{
                                                borderColor: `${tiktokPink}40`,
                                                color: "var(--accent-pink-text)",
                                                backgroundColor: `${tiktokPink}10`,
                                            }}
                                        >
                                            {item}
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
