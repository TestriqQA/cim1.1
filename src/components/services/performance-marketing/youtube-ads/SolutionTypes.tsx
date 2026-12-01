"use client";

import Link from "next/link";
import { ShoppingBag, Eye, Megaphone, MousePointerClick, Smartphone, Puzzle, Magnet } from "lucide-react";

export default function SolutionTypes() {
    // YouTube brand color (section pill)
    const youtubeRed = "#FF0000";

    // One colour per row, picked by its heading (as on Google Ads).
    // color = tile tint and hover border, text = the site's light/dark-safe text
    // token for the icon, fill = the tile's hover fill (white icon >= 5:1).
    const palette = {
        violet: { color: "#8b5cf6", text: "var(--accent-violet-text)", fill: "#6d28d9" }, // Brand Awareness: creative, brand
        green: { color: "#22c55e", text: "var(--accent-green-text)", fill: "#15803d" }, // Lead Generation: conversions
        orange: { color: "#f97316", text: "var(--accent-orange-text)", fill: "#c2410c" }, // E-commerce Sales: shopping
        indigo: { color: "#6366f1", text: "var(--accent-indigo-text)", fill: "#4338ca" }, // App Installs: tech, devices
        sky: { color: "#0ea5e9", text: "var(--accent-sky-text)", fill: "#0369a1" }, // Website Traffic: the web, clicks
        amber: { color: "#f59e0b", text: "var(--accent-amber-text)", fill: "#b45309" }, // Product Launch: attention, buzz
    };

    // The metric badges became one chip on the bottom line. Two unverifiable
    // figures were reworded: "+40% Recall" -> "Higher Recall", "-20% CPI" ->
    // "Lower CPI". Website Traffic icon is MousePointerClick (was TrendingUp).
    const solutions = [
        {
            icon: Eye,
            title: <Link href="/services/web-design-development/branding-services" className="hover:text-[var(--primary)] transition-colors">Brand Awareness</Link>,
            description: "Maximize reach and ad recall with high-impact video formats.",
            metric: "Higher Recall",
            accent: palette.violet,
        },
        {
            icon: Magnet,
            title: <Link href="/services/web-design-development/landing-pages" className="hover:text-[var(--primary)] transition-colors">Lead Generation</Link>,
            description: "Capture leads directly from video ads with custom forms.",
            metric: "More Leads",
            accent: palette.green,
        },
        {
            icon: ShoppingBag,
            title: <Link href="/services/seo-services/ecommerce-seo-services" className="hover:text-[var(--primary)] transition-colors">E-commerce Sales</Link>,
            description: "Drive purchases with shoppable video ads and product feeds.",
            metric: "Strong ROAS",
            accent: palette.orange,
        },
        {
            icon: Smartphone,
            title: <Link href="/services/mobile-app-development" className="hover:text-[var(--primary)] transition-colors">App Installs</Link>,
            description: "Scale app downloads across YouTube, Shorts, and Google play.",
            metric: "Lower CPI",
            accent: palette.indigo,
        },
        {
            icon: MousePointerClick,
            title: "Website Traffic",
            description: "Drive qualified traffic to your landing pages.",
            metric: "Higher CTR",
            accent: palette.sky,
        },
        {
            icon: Megaphone,
            title: "Product Launch",
            description: "Create massive buzz for new products with Masthead ads.",
            metric: "Max Reach",
            accent: palette.amber,
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--card-bg)", borderColor: "#555555" }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div className="text-center mb-10 md:mb-12">
                    {/* Badge (standard Solutions icon; wording kept) */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${youtubeRed}15`,
                            borderColor: `${youtubeRed}40`,
                        }}
                    >
                        <Puzzle className="w-4 h-4" style={{ color: "var(--accent-red-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-red-text)" }}>
                            Business Objectives
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Drive Real{" "}
                        <span
                            className="text-transparent bg-clip-text"
                            style={{ backgroundImage: `linear-gradient(to right, ${youtubeRed}, #ff4444)` }}
                        >
                            Business Results
                        </span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Align your video strategy with your core business objectives.
                    </p>
                </div>

                {/* Wide rows (as the approved Google Ads Our Solutions). Replaces
                    the gradient-border cards with a ping ring, a lift and a badge
                    that filled only on mouse hover. Icon tile on the left (on top
                    below 640px); title, description and the chip on the right.
                    Hover is calm: border in the row's colour, icon tile fills.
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
                                        <li
                                            className="px-3 py-1 rounded-full text-xs font-medium border border-[var(--border-color)]"
                                            style={{ color: "var(--foreground)", backgroundColor: "var(--card-bg)" }}
                                        >
                                            {solution.metric}
                                        </li>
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
