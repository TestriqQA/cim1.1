"use client";

import Link from "next/link";
import { Import, Settings, TrendingUp, Search, Workflow } from "lucide-react";

export default function Process() {
    const msBlue = "#0078D4";

    const steps = [
        {
            id: 1,
            icon: Import,
            title: "Import & Setup",
            description: "Seamlessly import high-performing Google Ads campaigns or structure new ones from scratch.",
        },
        {
            id: 2,
            icon: Search,
            title: <Link href="/services/seo-services" className="hover:text-[var(--primary)] transition-colors">Keyword Expansion</Link>,
            description: "Identify unique keywords and opportunities specific to the Bing search landscape.",
        },
        {
            id: 3,
            icon: Settings,
            title: "Audience Calibration",
            description: "Fine-tune targeting using LinkedIn profile data for precise B2B reach.",
        },
        {
            id: 4,
            icon: TrendingUp,
            title: <Link href="/blog/data-analytics-insights-action" className="hover:text-[var(--primary)] transition-colors">Scale & Optimize</Link>,
            description: "Expand to the Audience Network and optimize for ROAS across all placements.",
        },
    ];

    return (
        // The #process anchor the hero button targets is on the wrapper in page.tsx.
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--background)", borderColor: "#555555" }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div className="text-center mb-10 md:mb-12">
                    {/* Section pill (every section gets one), the standard Process icon. */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6"
                        style={{
                            backgroundColor: `${msBlue}15`,
                            borderColor: `${msBlue}40`,
                        }}
                    >
                        <Workflow className="w-4 h-4" style={{ color: "var(--accent-microsoft-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-microsoft-text)" }}>
                            Our Process
                        </span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Execution{" "}
                        <span
                            style={{ color: "var(--accent-microsoft-text)" }}
                        >
                            Framework
                        </span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        How we drive results on the Microsoft Advertising platform.
                    </p>
                </div>

                {/* Numbered step grid (as the approved Google Ads Process).
                    Replaces the connecting line, the rotating diamond nodes with a
                    glow and the cards that lifted on hover, and the faint grid
                    background. Each card: step number and icon on one line, title,
                    description. These steps have no details list, so there are no
                    chips. Hover is calm: blue border, icon tile fills (#005A9E,
                    white icon 7.1:1). */}
                <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((step) => {
                        const Icon = step.icon;
                        return (
                            <li
                                key={step.id}
                                className="group h-full flex flex-col p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-(--rd-brand-text)/60"
                                style={{ backgroundColor: "var(--card-bg)" }}
                            >
                                <div className="flex items-center justify-between mb-5">
                                    <span className="text-4xl font-bold leading-none tabular-nums" style={{ color: "var(--accent-microsoft-text)" }}>
                                        <span className="sr-only">Step </span>
                                        {String(step.id).padStart(2, "0")}
                                    </span>
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[#005A9E]"
                                        style={{ backgroundColor: `${msBlue}15` }}
                                    >
                                        <Icon aria-hidden="true" className="w-6 h-6 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: "var(--accent-microsoft-text)" }} />
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
                                    {step.title}
                                </h3>
                                <p className="leading-relaxed flex-1" style={{ color: "var(--secondary-text)" }}>
                                    {step.description}
                                </p>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}
