"use client";

import Link from "next/link";
import { ShoppingCart, MousePointerClick, Eye, Users, Download, Repeat, Puzzle } from "lucide-react";

export default function SolutionTypes() {
    // TikTok brand color (section pill)
    const tiktokPink = "#ff0050";

    // One colour per row, picked by its heading (as on Google Ads; the pink /
    // cyan pair repeated). color = tile tint and hover border, text = the
    // site's light/dark-safe text token for the icon, fill = the tile's hover
    // fill (white icon >= 5:1).
    const palette = {
        violet: { color: "#8b5cf6", text: "var(--accent-violet-text)", fill: "#6d28d9" }, // Brand Awareness: creative, brand
        pink: { color: "#ec4899", text: "var(--accent-pink-text)", fill: "#be185d" }, // Community Building: people, social
        orange: { color: "#f97316", text: "var(--accent-orange-text)", fill: "#c2410c" }, // E-commerce Sales: shopping
        sky: { color: "#0ea5e9", text: "var(--accent-sky-text)", fill: "#0369a1" }, // Traffic & Clicks: links, web
        green: { color: "#22c55e", text: "var(--accent-green-text)", fill: "#15803d" }, // App Installs: download, go
        teal: { color: "#14b8a6", text: "var(--accent-teal-text)", fill: "#0f766e" }, // Retargeting: coming back
    };

    // Traffic & Clicks uses MousePointerClick (was Rocket, which did not match
    // the heading and is the Process "Campaign Launch" icon).
    const solutions = [
        {
            icon: Eye,
            title: <Link href="/services/web-design-development/branding-services" className="hover:text-[var(--primary)] transition-colors">Brand Awareness</Link>,
            description: "Maximize reach with TopView and In-Feed ads.",
            backDetails: ["Video views optimization", "Reach & frequency", "Brand lift studies", "Sound-on engagement"],
            accent: palette.violet,
        },
        {
            icon: Users,
            title: "Community Building",
            description: "Grow followers and drive engagement with Spark Ads.",
            backDetails: ["Follower growth", "Engagement campaigns", "Comment optimization", "Profile visits"],
            accent: palette.pink,
        },
        {
            icon: ShoppingCart,
            title: <Link href="/services/seo-services/ecommerce-seo-services" className="hover:text-[var(--primary)] transition-colors">E-commerce Sales</Link>,
            description: "Drive purchases with TikTok Shop and Shopping Ads.",
            backDetails: ["Shop integration", "Catalog ads", "Dynamic product ads", "Live shopping"],
            accent: palette.orange,
        },
        {
            icon: MousePointerClick,
            title: "Traffic & Clicks",
            description: "Send users to your website or landing page.",
            backDetails: ["Click optimization", "Landing pages", "UTM tracking", "Conversion API"],
            accent: palette.sky,
        },
        {
            icon: Download,
            title: <Link href="/services/mobile-app-development" className="hover:text-[var(--primary)] transition-colors">App Installs</Link>,
            description: "Drive quality app downloads and in-app events.",
            backDetails: ["App installs", "In-app events", "Value optimization", "Playable ads"],
            accent: palette.green,
        },
        {
            icon: Repeat,
            title: "Retargeting",
            description: "Re-engage viewers and website visitors.",
            backDetails: ["Custom audiences", "Pixel retargeting", "Engagement retargeting", "Lookalikes"],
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
                            backgroundColor: `${tiktokPink}15`,
                            borderColor: `${tiktokPink}40`,
                        }}
                    >
                        <Puzzle className="w-4 h-4" style={{ color: "var(--accent-pink-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-pink-text)" }}>
                            Ad Solutions
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Campaign <span style={{ color: "var(--accent-pink-text)" }}>Objectives</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Full-funnel strategies for every marketing goal.
                    </p>
                </div>

                {/* Wide rows (as on Google Ads). Replaces the 3D flip cards, whose 4
                    details showed only when a mouse flipped the card (phones never
                    saw them). Icon tile on the left (on top below 640px); title,
                    description and the details as chips on the right. Hover is calm:
                    border in the row's colour, icon tile fills. 2 columns from 1024. */}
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
