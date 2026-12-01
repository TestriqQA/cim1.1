"use client";

import Link from "next/link";
import { MessageCircle, Repeat2, Settings, TrendingUp, Workflow } from "lucide-react";

export default function Process() {

    // Setup & Pixel uses Settings (was Zap, which also marked "High Velocity").
    // The section id="process" is on the wrapper in the page file.
    const steps = [
        {
            id: 1,
            icon: Settings,
            title: "Setup & Pixel",
            description: "Install the X Pixel and configure conversion events to track real impact.",
        },
        {
            id: 2,
            icon: MessageCircle,
            title: <Link href="/services/brand-identity-design" className="hover:text-[var(--primary)] transition-colors">Creative Strategy</Link>,
            description: "Design 'Stop the Scroll' assets optimized for mobile feed consumption.",
        },
        {
            id: 3,
            icon: Repeat2,
            title: "Launch & Amplify",
            description: "Deploy campaigns targeting high-intent conversations and keywords.",
        },
        {
            id: 4,
            icon: TrendingUp,
            title: <Link href="/blog/data-analytics-insights-action" className="hover:text-[var(--primary)] transition-colors">Analysis & Scale</Link>,
            description: "Optimize based on engagement rates and cost-per-acquisition metrics.",
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t border-gray-400 dark:border-gray-800"
            style={{
                backgroundColor: "var(--background)",
            }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div className="text-center mb-10 md:mb-12">
                    {/* Section pill (every section gets one), the standard Process icon. */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6"
                        style={{
                            backgroundColor: "color-mix(in srgb, var(--foreground) 8%, transparent)",
                            borderColor: "color-mix(in srgb, var(--foreground) 22%, transparent)",
                        }}
                    >
                        <Workflow className="w-4 h-4" style={{ color: "var(--foreground)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                            Our Process
                        </span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Campaign Velocity
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        From setup to viral scale in four strategic steps.
                    </p>
                </div>

                {/* Numbered step grid (as on Google Ads). Replaces the timeline with
                    its shimmering line and the lifting cards. Each card: step number
                    and icon on one line, title, description. These steps have no
                    detail lists, so there are no chips. Hover is calm: blue border,
                    icon tile fills with the text colour (black/white, X's logo colours). */}
                <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((step) => {
                        const Icon = step.icon;
                        return (
                            <li
                                key={step.id}
                                className="group h-full flex flex-col p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-[var(--foreground)]/40"
                                style={{ backgroundColor: "var(--card-bg)" }}
                            >
                                <div className="flex items-center justify-between mb-5">
                                    <span className="text-4xl font-bold leading-none tabular-nums" style={{ color: "var(--foreground)" }}>
                                        <span className="sr-only">Step </span>
                                        {String(step.id).padStart(2, "0")}
                                    </span>
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[var(--foreground)]"
                                        style={{ backgroundColor: "color-mix(in srgb, var(--foreground) 8%, transparent)" }}
                                    >
                                        <Icon aria-hidden="true" className="w-6 h-6 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-[var(--background)]" style={{ color: "var(--foreground)" }} />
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
