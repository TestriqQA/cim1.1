"use client";

import { Target, ShoppingBag, Briefcase, MapPin, Puzzle, Magnet, Eye } from "lucide-react";
import Link from "next/link";

export default function SolutionTypes() {
    // Google Ads brand color (section pill)
    const googleBlue = "#4285f4";

    // One colour per row, picked by its heading (user, 1 Dec 2026: "give all 6
    // cards different color related to their Heading"; the Google 4 repeated).
    // color = tile tint and hover border, text = the site's light/dark-safe text
    // token for the icon, fill = the tile's hover fill (white icon >= 5:1).
    const palette = {
        orange: { color: "#f97316", text: "var(--accent-orange-text)", fill: "#c2410c" }, // E-commerce: shopping
        green: { color: "#22c55e", text: "var(--accent-green-text)", fill: "#15803d" }, // Lead Generation: conversions
        violet: { color: "#8b5cf6", text: "var(--accent-violet-text)", fill: "#6d28d9" }, // Brand Awareness: creative
        indigo: { color: "#6366f1", text: "var(--accent-indigo-text)", fill: "#4338ca" }, // B2B: corporate
        red: { color: "#ef4444", text: "var(--accent-red-text)", fill: "#b91c1c" }, // Local Business: map pin
        teal: { color: "#14b8a6", text: "var(--accent-teal-text)", fill: "#0f766e" }, // Remarketing: coming back
    };

    // Details renamed to Google's current features (user, 1 Dec 2026):
    // Smart Shopping -> Performance Max for retail (merged 2022), Similar
    // audiences -> Optimized targeting (Similar audiences retired 2023).
    const solutions = [
        {
            icon: ShoppingBag,
            title: <Link href="/services/web-design-development/ecommerce-development-company" className="hover:text-[var(--primary)] transition-colors">E-commerce</Link>,
            frontDescription: "Shopping and Performance Max campaigns that drive product sales.",
            backDetails: ["Product feed management", "Dynamic remarketing", "Performance Max for retail", "ROAS optimization"],
            accent: palette.orange,
        },
        {
            icon: Magnet,
            title: <Link href="/services/performance-marketing" className="hover:text-[var(--primary)] transition-colors">Lead Generation</Link>,
            frontDescription: "Search campaigns optimized for high-quality leads and conversions.",
            backDetails: ["Form optimization", "Call tracking", "Lead scoring", "CRM integration"],
            accent: palette.green,
        },
        {
            icon: Eye,
            title: <Link href="/services/web-design-development/branding-services" className="hover:text-[var(--primary)] transition-colors">Brand Awareness</Link>,
            frontDescription: "Display and YouTube campaigns that build brand recognition.",
            backDetails: ["Custom audiences", "Affinity targeting", "Frequency capping", "Viewability tracking"],
            accent: palette.violet,
        },
        {
            icon: Briefcase,
            title: <Link href="/services/performance-marketing/linkedin-ads" className="hover:text-[var(--primary)] transition-colors">B2B Marketing</Link>,
            frontDescription: "Targeting decision-makers with search and display campaigns.",
            backDetails: ["Industry targeting", "Company size filters", "LinkedIn integration", "ABM campaigns"],
            accent: palette.indigo,
        },
        {
            icon: MapPin,
            title: <Link href="/services/seo-services/local-seo-services" className="hover:text-[var(--primary)] transition-colors">Local Business</Link>,
            frontDescription: "Drive foot traffic and local leads with geo-targeted campaigns.",
            backDetails: ["Local search ads", "Google Maps ads", "Location extensions", "Store visit tracking"],
            accent: palette.red,
        },
        {
            icon: Target,
            title: "Remarketing",
            frontDescription: "Re-engage website visitors and past customers across Google.",
            backDetails: ["RLSA campaigns", "Dynamic ads", "Customer match", "Optimized targeting"],
            accent: palette.teal,
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--card-bg)", borderColor: "#555555" }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                {/* Header */}
                <div className="text-center mb-10 md:mb-12">
                    {/* Badge */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${googleBlue}15`,
                            borderColor: `${googleBlue}40`,
                        }}
                    >
                        <Puzzle className="w-4 h-4" style={{ color: "var(--accent-google-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-google-text)" }}>
                            Our Solutions
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Solutions for <span style={{ color: "var(--accent-google-text)" }}>Every Business</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Tailored Google Ads strategies for your specific industry and goals.
                    </p>
                </div>

                {/* Wide rows (user, 1 Dec 2026: "redesign Our Solutions, something
                    simple and good"; chose A). Replaces the 3D flip cards, whose 4
                    details showed only when a mouse flipped the card (phones never
                    saw them). Icon tile on the left (on top below 640px); title,
                    description and the details as chips on the right. Hover is calm,
                    as on Our Service: border in the row's colour, icon tile fills.
                    2 columns from 1024; rows in a line share its height. */}
                <div className="grid lg:grid-cols-2 gap-6">
                    {solutions.map((solution, idx) => {
                        const Icon = solution.icon;
                        return (
                            <div
                                key={idx}
                                className="group h-full flex flex-col sm:flex-row gap-4 sm:gap-5 p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-[var(--sol-color)]"
                                style={{ backgroundColor: "var(--background)", ["--sol-color" as string]: `${solution.accent.color}99`, ["--sol-fill" as string]: solution.accent.fill }}
                            >
                                <div
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[var(--sol-fill)]"
                                    style={{ backgroundColor: `${solution.accent.color}15` }}
                                >
                                    <Icon aria-hidden="true" className="w-7 h-7 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: solution.accent.text }} />
                                </div>

                                <div className="min-w-0 flex-1 flex flex-col">
                                    <h3 className="text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
                                        {solution.title}
                                    </h3>
                                    <p className="leading-relaxed mb-4 flex-1" style={{ color: "var(--secondary-text)" }}>
                                        {solution.frontDescription}
                                    </p>
                                    <ul className="flex flex-wrap gap-2">
                                        {solution.backDetails.map((detail) => (
                                            <li
                                                key={detail}
                                                className="px-3 py-1 rounded-full text-xs font-medium border border-[var(--border-color)]"
                                                style={{ color: "var(--foreground)", backgroundColor: "var(--card-bg)" }}
                                            >
                                                {detail}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
