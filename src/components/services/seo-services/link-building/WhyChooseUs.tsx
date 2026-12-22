"use client";

import { ShieldCheck, Target, FileChartColumn, Users, Trophy } from "lucide-react";
import Link from "next/link";

// Why Choose Us, layout C "centred header + equal cards" (Technical SEO set,
// 30 Nov 2026). This page has four reasons, so they sit 2 x 2 and then 4 across
// from 1280 (no card alone on a row); equal sizes wherever cards sit side by
// side, phone cards fit their text. Hover is calm: the border turns cyan and the
// icon tile fills in; the 3D tilt, cyan shadow and icon grow are removed.
export default function WhyChooseUs() {
    // Link Building Cyan theme color
    const linkCyan = "#5c3590";

    // Icons by meaning: white-hat / no risk = ShieldCheck (was Shield),
    // niche relevance = Target (kept), reporting = FileChartColumn (was
    // BarChart3; as on the Process's reporting step), team = Users (kept).
    // highlight: the card's own short line. It used to appear as a dark chip
    // only on hover; it now sits under the description at all times.
    const benefits = [
        {
            id: 1,
            icon: ShieldCheck,
            title: "100% White-Hat",
            description: "We only use ethical, Google-approved link building tactics. No PBNs, no spam, no risk.",
            highlight: "Zero Penalty Risk",
        },
        {
            id: 2,
            icon: Target,
            title: "Niche Relevance",
            description: <>Every link we build is from a site relevant to your industry, maximizing <Link href="/services/seo-services" className="underline underline-offset-2 hover:underline" style={{ color: "var(--accent-cyan-text)" }}>SEO value</Link>.</>,
            highlight: "Industry-Targeted",
        },
        {
            id: 3,
            icon: FileChartColumn,
            title: "Transparent Reporting",
            description: "Monthly reports with every link, its DA/DR, traffic, and placement context.",
            highlight: "Full Visibility",
        },
        {
            id: 4,
            icon: Users,
            title: "Dedicated Team",
            description: "A dedicated outreach specialist and content writer assigned to your campaign.",
            highlight: "Personal Attention",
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
                    {/* Badge */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${linkCyan}15`,
                            borderColor: `${linkCyan}40`,
                        }}
                    >
                        <Trophy className="w-4 h-4" style={{ color: linkCyan }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-cyan-text)" }}>
                            Why Choose Us
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Why Choose <span style={{ color: "var(--accent-cyan-text)" }}>Us</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Partner with a team that prioritizes quality, transparency, and results.
                    </p>
                </div>

                {/* Four equal cards. The decorative "Included" tick row under each card
                    was removed (like the "Local" tags on Local SEO, 30 Nov 2026). */}
                <div className="grid md:auto-rows-fr md:grid-cols-2 xl:grid-cols-4 gap-6">
                    {benefits.map((benefit) => {
                        const Icon = benefit.icon;
                        return (
                            <div
                                key={benefit.id}
                                className="group h-full flex flex-col p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-(--rd-brand-text)/60"
                                style={{ backgroundColor: "var(--card-bg)" }}
                            >
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-[#6b41a3]/15 text-(--rd-brand-text) transition-colors duration-300 motion-reduce:transition-none group-hover:bg-[#4b277a] group-hover:text-white">
                                    <Icon className="w-6 h-6" aria-hidden="true" />
                                </div>
                                <h3 className="text-lg md:text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
                                    {benefit.title}
                                </h3>
                                <p className="leading-relaxed flex-1" style={{ color: "var(--secondary-text)" }}>
                                    {benefit.description}
                                </p>
                                <p className="mt-4 text-sm font-semibold" style={{ color: "var(--accent-cyan-text)" }}>
                                    {benefit.highlight}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
