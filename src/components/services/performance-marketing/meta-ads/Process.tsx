"use client";

import Link from "next/link";
import { Lightbulb, Target, Palette, Rocket, BarChart, RefreshCw, Workflow } from "lucide-react";

export default function Process() {
    // Meta brand colors
    const metaBlue = "#1877f2";

    const steps = [
        {
            id: 1,
            icon: Lightbulb,
            title: <Link href="/blog/digital-marketing-strategy-planning-to-execution" className="hover:text-[var(--primary)] transition-colors">Discovery & Strategy</Link>,
            description: "Deep-dive into your business, audience, and goals to craft a winning Meta Ads strategy.",
            deliverables: ["Audience research", "Competitor analysis", "Campaign roadmap"],
        },
        {
            id: 2,
            icon: Target,
            title: "Audience Building",
            description: "Create precise custom and lookalike audiences using your first-party data and Meta's targeting.",
            deliverables: ["Custom audiences", "Lookalikes", "Interest targeting"],
        },
        {
            id: 3,
            icon: Palette,
            title: "Creative Production",
            description: "Design scroll-stopping creatives optimized for each placement and format.",
            deliverables: ["Ad creatives", "Copy variations", "Video content"],
        },
        {
            id: 4,
            icon: Rocket,
            title: "Campaign Launch",
            description: "Strategic launch with proper pixel setup, event tracking, and conversion optimization.",
            deliverables: ["Pixel configuration", "Event setup", "Campaign structure"],
        },
        {
            id: 5,
            icon: BarChart,
            title: <Link href="/blog/data-analytics-insights-action" className="hover:text-[var(--primary)] transition-colors">Optimization</Link>,
            description: "Continuous testing and optimization based on real performance data and insights.",
            deliverables: ["A/B testing", "Bid optimization", "Creative iteration"],
        },
        {
            id: 6,
            icon: RefreshCw,
            title: "Scale & Iterate",
            description: "Scale winning campaigns and continuously iterate for better results and higher ROAS.",
            deliverables: ["Budget scaling", "Channel expansion", "LTV optimization"],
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
                            backgroundColor: `${metaBlue}15`,
                            borderColor: `${metaBlue}40`,
                        }}
                    >
                        <Workflow className="w-4 h-4" style={{ color: "var(--accent-meta-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-meta-text)" }}>
                            Our Process
                        </span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        How We <span style={{ color: "var(--accent-meta-text)" }}>Work</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        A proven 6-step process for Meta Ads success.
                    </p>
                </div>

                {/* Numbered step grid, as on Google Ads. Replaces the zig-zag
                    timeline (each desktop card filled one half and left the other
                    empty; gradient line, pulsing nodes, spinning icons). Each card:
                    step number and icon on one line, title, description (flex-1)
                    and the 3 deliverables as chips on the bottom line. Hover is
                    calm: blue border, icon tile fills. */}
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
                                    <span className="text-4xl font-bold leading-none tabular-nums" style={{ color: "var(--accent-meta-text)" }}>
                                        <span className="sr-only">Step </span>
                                        {String(step.id).padStart(2, "0")}
                                    </span>
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[#1462cc]"
                                        style={{ backgroundColor: `${metaBlue}15` }}
                                    >
                                        <Icon aria-hidden="true" className="w-6 h-6 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: "var(--accent-meta-text)" }} />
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
                                                borderColor: `${metaBlue}40`,
                                                color: "var(--accent-meta-text)",
                                                backgroundColor: `${metaBlue}10`,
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
