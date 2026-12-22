"use client";

import Link from "next/link";
import { Search, Target, Palette, Rocket, BarChart, RefreshCw, Workflow } from "lucide-react";

export default function Process() {
    // LinkedIn brand color
    const linkedInBlue = "#0a66c2";

    const steps = [
        {
            id: 1,
            icon: Search,
            title: "Account Audit",
            description: "Deep analysis of your LinkedIn presence and competitive landscape.",
            deliverables: ["Audience audit", "Competitor analysis", "Opportunity mapping"],
        },
        {
            id: 2,
            icon: Target,
            title: <Link href="/blog/digital-marketing-strategy-planning-to-execution" className="hover:text-[var(--primary)] transition-colors">Targeting Strategy</Link>,
            description: "Build precision audiences using LinkedIn's professional data.",
            deliverables: ["ICP development", "Audience segments", "ABM lists"],
        },
        {
            id: 3,
            icon: Palette,
            title: <Link href="/services/brand-identity-design" className="hover:text-[var(--primary)] transition-colors">Creative Development</Link>,
            description: "Design professional, high-converting ads for B2B audiences.",
            deliverables: ["Ad creatives", "Copy variations", "A/B test plan"],
        },
        {
            id: 4,
            icon: Rocket,
            title: "Campaign Launch",
            description: "Strategic launch with proper tracking and attribution setup.",
            deliverables: ["Insight Tag setup", "Conversion tracking", "UTM strategy"],
        },
        {
            id: 5,
            icon: BarChart,
            title: <Link href="/blog/data-analytics-insights-action" className="hover:text-[var(--primary)] transition-colors">Optimize & Test</Link>,
            description: "Continuous optimization based on engagement and conversion data.",
            deliverables: ["Bid optimization", "Audience refinement", "Creative testing"],
        },
        {
            id: 6,
            icon: RefreshCw,
            title: "Scale & Report",
            description: "Scale winning campaigns and deliver transparent reporting.",
            deliverables: ["Budget scaling", "Executive reports", "Strategy iteration"],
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
                            backgroundColor: `${linkedInBlue}15`,
                            borderColor: `${linkedInBlue}40`,
                        }}
                    >
                        <Workflow className="w-4 h-4" style={{ color: "var(--accent-linkedin-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-linkedin-text)" }}>
                            Our Process
                        </span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        How We <span style={{ color: "var(--accent-linkedin-text)" }}>Work</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        A proven methodology for LinkedIn Ads success.
                    </p>
                </div>

                {/* Numbered step grid (ported from the approved Google Ads Process).
                    Replaces the zig-zag timeline, where every desktop card filled
                    one half and left the other half empty, and its pinging nodes.
                    Each card: step number and icon on one line, title, description
                    (flex-1) and the 3 deliverables as chips on the bottom line.
                    Hover is calm: blue border, icon tile fills. */}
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
                                    <span className="text-4xl font-bold leading-none tabular-nums" style={{ color: "var(--accent-linkedin-text)" }}>
                                        <span className="sr-only">Step </span>
                                        {String(step.id).padStart(2, "0")}
                                    </span>
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[#0a66c2]"
                                        style={{ backgroundColor: `${linkedInBlue}15` }}
                                    >
                                        <Icon aria-hidden="true" className="w-6 h-6 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: "var(--accent-linkedin-text)" }} />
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
                                                borderColor: `${linkedInBlue}40`,
                                                color: "var(--accent-linkedin-text)",
                                                backgroundColor: `${linkedInBlue}10`,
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
