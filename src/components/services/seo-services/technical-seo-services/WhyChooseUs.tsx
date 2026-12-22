"use client";

import { Globe, BadgeCheck, Microscope, Terminal, Boxes, FileChartColumn, Trophy } from "lucide-react";
import Link from "next/link";

// Why Choose Us, layout C "centred header + 3x2 cards" (user, 30 Nov 2026).
// Centred pill, heading and intro, then six equal cards (md:auto-rows-fr; phone cards fit their text) in
// 3 columns. Hover is calm: the border turns
// purple and the icon tile fills in; no lift, shadow or glow.
export default function WhyChooseUs() {
    // Technical SEO Purple theme color
    const techPurple = "#7447b8";

    // Icons by meaning (they used to be CheckCircle, TrendingUp, Target, Award,
    // Clock, Users, which mostly didn't match the titles): global = Globe,
    // tested = BadgeCheck (site "verified" icon), root cause = Microscope,
    // developers = Terminal, platforms = Boxes (Layers is the Tech Stack pill's
    // icon), reporting = FileChartColumn.
    const benefits = [
        {
            icon: Globe,
            title: "Deep Global Expertise",
            description: "Our strategists have hands-on experience with every major algorithm shift since the 90s.",
        },
        {
            icon: BadgeCheck,
            title: "Rigorously Tested Implementation",
            description: "Our team delivered rigorously tested apps for fintech clients using React/Next.js.",
        },
        {
            icon: Microscope,
            title: "Root Cause Analysis",
            description: "We don't just fix symptoms - we solve underlying server and code issues.",
        },
        {
            icon: Terminal,
            title: "Developer-First Collaboration",
            description: <>We provide clear <Link href="/services/seo-services" className="underline underline-offset-2 hover:text-[var(--accent-violet-text)] transition-colors">technical SEO checklist</Link> for developers to ensure seamless implementation.</>,
        },
        {
            icon: Boxes,
            title: "Platform Specialists",
            description: <>Expert <Link href="/services/web-design-development/headless-traditional-cms" className="underline underline-offset-2 hover:text-[var(--accent-violet-text)] transition-colors">technical SEO for headless CMS websites</Link>, <Link href="/services/web-design-development/wordpress-development-services" className="underline underline-offset-2 hover:text-[var(--accent-violet-text)] transition-colors">WordPress</Link>, Shopify, and custom stacks.</>,
        },
        {
            icon: FileChartColumn,
            title: "Transparent Reporting",
            description: <>See exactly how your <Link href="/contact" className="underline underline-offset-2 hover:text-[var(--accent-violet-text)] transition-colors">technical SEO cost for business websites 2026</Link> translates into performance gains.</>,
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
                            backgroundColor: `${techPurple}15`,
                            borderColor: `${techPurple}40`,
                        }}
                    >
                        <Trophy className="w-4 h-4" style={{ color: techPurple }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-violet-text)" }}>
                            Why Choose Us
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Global Technical Expertise. <span style={{ color: "var(--accent-violet-text)" }}>Measurable ROI.</span>
                    </h2>
                    <p className="text-lg max-w-3xl mx-auto leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                        Why hire a <Link href="/about" className="underline underline-offset-2 hover:text-[var(--accent-violet-text)] transition-colors">technical SEO expert</Link> from our team? Because we&apos;ve delivered sustained traffic growth for clients by fixing the issues others miss.
                    </p>
                    {/* The two vague stats ("High volume / Pages Crawled", "Faster /
                        Avg. Speed Boost") were removed (user, 30 Nov 2026). */}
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
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-[#4b277a]/15 text-(--rd-brand-text) transition-colors duration-300 motion-reduce:transition-none group-hover:bg-[#4b277a] group-hover:text-white">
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
