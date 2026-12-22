"use client";

import { LocateFixed, Map, UserCheck, Phone, MousePointerClick, LockOpen, ShieldCheck } from "lucide-react";
import Link from "next/link";

// Why Choose Us, layout C "centred header + 3x2 cards" (Technical SEO set, 30 Nov 2026).
// Centred pill, heading and intro, then six equal cards (md:auto-rows-fr; phone cards fit their text) in
// 3 columns. Hover is calm: the border turns
// amber and the icon tile fills in; no lift, shadow or glow.
export default function WhyChooseUs() {
    // Local SEO Amber theme color
    const localAmber = "#a93c96";

    // Icons by meaning (they were MapPin, Search, Users, Phone, BarChart and
    // Check): proximity = LocateFixed, Map Pack = Map (as on Our Service),
    // human verification = UserCheck, call tracking = Phone, conversions =
    // MousePointerClick (click-to-call), no lock-in = LockOpen.
    const benefits = [
        {
            icon: LocateFixed,
            title: "Proximity & Relevance Mastery",
            description: <><Link href="/services/seo-services/on-page-seo-services" className="underline underline-offset-2 hover:text-[var(--accent-amber-text)] transition-colors">By creating neighborhood-specific content clusters</Link>, we ensure your business appears for the highest-converting proximity searches within 1-5 miles.</>,
        },
        {
            icon: Map,
            title: "Proprietary Map Pack Ranking Strategies",
            description: "Exclusive tactics to outrank competitors - Our team reverse-engineered Google's local search algorithm through 10,000+ A/B tests. We know which GBP categories trigger featured snippets and which citation sources Google weighs heaviest in 2026.",
        },
        {
            icon: UserCheck,
            title: "Manual Human Verification (No Bots)",
            description: "Real people verifying every citation - While competitors use automated bots that create formatting errors, our team manually submits and double-checks every listing. This attention to detail prevents the NAP inconsistencies that tank local rankings.",
        },
        {
            icon: Phone,
            title: "Full Call Tracking & Attribution",
            description: <><Link href="/services/performance-marketing" className="underline underline-offset-2 hover:text-[var(--accent-amber-text)] transition-colors">Know exactly which keywords generate paying customers</Link> - We implement dynamic number insertion (DNI) and call recording to track every phone lead back to its source.</>,
        },
        {
            icon: MousePointerClick,
            title: "Conversion Rate Optimization for GBP",
            description: <><Link href="/services/performance-marketing" className="underline underline-offset-2 hover:underline">Traffic means nothing without conversions</Link> - We A/B test GBP descriptions, service menu layouts, booking button placements, and photo sequences to maximize click-to-call rates. Our optimized profiles convert higher than industry benchmarks.</>,
        },
        {
            icon: LockOpen,
            title: "No Long-Term Lock-In Contracts",
            description: "We earn your business every month - Unlike agencies requiring 12-month commitments, we offer month-to-month agreements. If we don't deliver top 5 Map Pack rankings within 90 days, cancel anytime. 92% of clients renew.",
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
                            backgroundColor: `${localAmber}15`,
                            borderColor: `${localAmber}40`,
                        }}
                    >
                        {/* The page's own pill kept: "Why Trust Us" with ShieldCheck (trust). */}
                        <ShieldCheck className="w-4 h-4" style={{ color: localAmber }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-amber-text)" }}>
                            Why Trust Us
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Why Trust Us With Your <span style={{ color: "var(--accent-amber-text)" }}>Local Market?</span>
                    </h2>
                    <p className="text-lg max-w-3xl mx-auto leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                        We&apos;re a global local SEO company serving hospitality, medical, legal, home services, retail, and real estate sectors. Our proprietary geo-targeting strategies combined with Google&apos;s 2026 local search algorithms transform your Google Business Profile into a lead-generating powerhouse that drives more phone calls and foot traffic.
                    </p>

                    {/* The vague retention stat ("High") was removed (user, 30 Nov 2026). */}
                </div>

                {/* Six equal cards, 3 per row on desktop. */}
                <div className="grid md:auto-rows-fr md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {benefits.map((benefit) => {
                        const Icon = benefit.icon;
                        return (
                            <div
                                key={benefit.title}
                                className="group h-full p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-(--rd-accent)/60"
                                style={{ backgroundColor: "var(--card-bg)" }}
                            >
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-[#97288e]/15 text-(--rd-accent) transition-colors duration-300 motion-reduce:transition-none group-hover:bg-[#97288e] group-hover:text-white">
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
