"use client";

import Link from "next/link";
import { Search, Shield, TrendingUp, UserPlus, DollarSign, ChartPie, Puzzle } from "lucide-react";

export default function SolutionTypes() {
    // Amazon brand color (section pill)
    const amazonOrange = "#FF9900";

    // One colour per row, picked by its heading (as on the approved Google Ads
    // page; this page alternated orange and white, and white was invisible on
    // the light theme). color = tile tint and hover border, text = the site's
    // light/dark-safe text token for the icon, fill = the tile's hover fill
    // (white icon >= 5:1).
    const palette = {
        sky: { color: "#0ea5e9", text: "var(--accent-sky-text)", fill: "#0369a1" }, // Search Visibility: being seen
        red: { color: "#ef4444", text: "var(--accent-red-text)", fill: "#b91c1c" }, // Brand Defense: protection
        green: { color: "#22c55e", text: "var(--accent-green-text)", fill: "#15803d" }, // Sales Growth: growth
        violet: { color: "#8b5cf6", text: "var(--accent-violet-text)", fill: "#6d28d9" }, // New Customer Acq.: new audiences
        amber: { color: "#f59e0b", text: "var(--accent-amber-text)", fill: "#b45309" }, // ACOS Reduction: spend / money
        indigo: { color: "#6366f1", text: "var(--accent-indigo-text)", fill: "#4338ca" }, // Market Share: category share
    };

    // Icons match their heading: Brand Defense Shield (was Trophy, now the Why
    // Choose Us pill icon), New Customer Acq. UserPlus (was Users), Market Share
    // ChartPie (was BarChart).
    const solutions = [
        {
            icon: Search,
            title: <Link href="/services/seo-services" className="hover:text-[var(--primary)] transition-colors">Search Visibility</Link>,
            description: "Own the top spots for high-value keywords.",
            backDetails: ["Keyword Research", "Bid Optimization", "Negative Keywords", "Search Term Isolation"],
            accent: palette.sky,
        },
        {
            icon: Shield,
            title: <Link href="/services/web-design-development/branding-services" className="hover:text-[var(--primary)] transition-colors">Brand Defense</Link>,
            description: "Protect your branded keywords from competitors.",
            backDetails: ["Brand Protection", "Competitor Conquering", "Share of Voice", "Trademark Defense"],
            accent: palette.red,
        },
        {
            icon: TrendingUp,
            title: "Sales Growth",
            description: "Accelerate sales velocity and BSR ranking.",
            backDetails: ["Velocity Campaigns", "Coupon Strategy", "Deal Promotion", "Listing Optimization"],
            accent: palette.green,
        },
        {
            icon: UserPlus,
            title: "New Customer Acq.",
            description: "Reach shoppers who haven't bought from you yet.",
            backDetails: ["Audience Targeting", "Category Targeting", "Retargeting", "Lookalike Audiences"],
            accent: palette.violet,
        },
        {
            icon: DollarSign,
            title: "ACOS Reduction",
            description: "Optimize spend for maximum profitability.",
            backDetails: ["Waste Reduction", "Bid Mgmt Strategy", "Placement Optimization", "Dayparting"],
            accent: palette.amber,
        },
        {
            icon: ChartPie,
            title: "Market Share",
            description: "Aggressively expand your digital shelf space.",
            backDetails: ["Shelf Analysis", "Category Dominance", "Cross-selling", "Bundling"],
            accent: palette.indigo,
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--card-bg)", borderColor: "#555555" }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div className="text-center mb-10 md:mb-12">
                    {/* Badge (wording kept; standard Our Solutions icon) */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${amazonOrange}15`,
                            borderColor: `${amazonOrange}40`,
                        }}
                    >
                        <Puzzle className="w-4 h-4" style={{ color: "var(--accent-orange-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-orange-text)" }}>
                            Strategic Objectives
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Strategic{" "}
                        <span style={{ color: "var(--accent-orange-text)" }}>
                            Objectives
                        </span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Tailored campaigns designed to hit your specific business goals.
                    </p>
                </div>

                {/* Wide rows (as the approved Google Ads Our Solutions). Replaces the
                    3D flip cards, whose 4 details showed only when a mouse flipped
                    the card (phones never saw them). Icon tile on the left (on top
                    below 640px); title, description and the details as chips on the
                    right. Hover is calm: border in the row's colour, icon tile fills.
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
                                        {solution.description}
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
