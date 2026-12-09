"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Layers, LayoutDashboard, Gavel, Database } from "lucide-react";

// Tech Stack redesign (as the approved Google Ads page, 1 Dec 2026, A "3
// columns, no tabs"). All tools are visible at once: one card per category,
// each listing its tools as rows (logo on a white tile, name, short line).
// Replaced: the 3 tabs and the lifting, shadowed tool cards.
export default function TechStack() {
    // Amazon brand color
    const amazonOrange = "#FF9900";

    // Category icons: Amazon Ecosystem LayoutDashboard (consoles), Bid & PPC
    // Gavel (same as the Bid Management process step), Data Intelligence Database.
    const categories: {
        id: string;
        label: string;
        icon: React.ElementType;
        tools: { name: string; description: string | React.ReactNode; logo: string; lightTile?: boolean }[];
    }[] = [
        {
            id: "platform",
            label: "Amazon Ecosystem",
            icon: LayoutDashboard,
            tools: [
                { name: "Advertising Console", description: "Campaign Management", logo: "/images/performance-marketing-logos/Amazon-ads-logo.svg", lightTile: true },
                { name: "Seller Central", description: "Inventory & Sales", logo: "/images/performance-marketing-logos/Amazon-ads-logo.svg", lightTile: true },
                // Was "Amazon DSP" / "Programmatic": Amazon now runs DSP, display and video from Amazon Ads Agent (9 Dec 2026).
                { name: "Amazon Ads Agent", description: "AI Campaign Platform", logo: "/images/performance-marketing-logos/Amazon-ads-logo.svg", lightTile: true },
            ],
        },
        {
            id: "optimization",
            label: "Bid & PPC",
            icon: Gavel,
            tools: [
                { name: "Helium 10", description: <Link href="/services/seo-services" className="hover:text-[var(--primary)] transition-colors">Keyword Research</Link>, logo: "/images/techstack_logos/Helium-10-logo.png", lightTile: true },
                { name: "Jungle Scout", description: "Product Research", logo: "/images/techstack_logos/Jungle-Scout-logo.png", lightTile: true },
                { name: "Pacvue", description: "Enterprise PPC", logo: "/images/techstack_logos/Pacvue-logo.png" },
            ],
        },
        {
            id: "intelligence",
            label: "Data Intelligence",
            icon: Database,
            tools: [
                { name: "DataHawk", description: <Link href="/services/seo-services" className="hover:text-[var(--primary)] transition-colors">SEO & Analytics</Link>, logo: "/images/techstack_logos/DataHawk-logo.png" },
                { name: "Keepa", description: "Price Tracking", logo: "/images/techstack_logos/Keepa-logo.png" },
                { name: "Teikametrics", description: "AI Optimization", logo: "/images/techstack_logos/Teikametrics-logo.jpg" },
            ],
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--background)", borderColor: "#555555" }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div className="text-center mb-10 md:mb-12">
                    {/* Section pill (every section gets one), the standard Tech Stack icon. */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${amazonOrange}15`,
                            borderColor: `${amazonOrange}40`,
                        }}
                    >
                        <Layers className="w-4 h-4" style={{ color: "var(--accent-orange-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-orange-text)" }}>
                            Our Tech Stack
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Advanced{" "}
                        <span style={{ color: "var(--accent-orange-text)" }}>
                            Tech Stack
                        </span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Leveraging best-in-class tools for keyword dominance and bid optimization.
                    </p>
                </div>

                {/* One card per category, side by side from 1024, stacked below. */}
                <div className="grid lg:grid-cols-3 gap-6 lg:items-start">
                    {categories.map((cat) => {
                        const Icon = cat.icon;
                        return (
                            <div
                                key={cat.id}
                                className="p-6 md:p-8 rounded-2xl border border-[var(--border-color)]"
                                style={{ backgroundColor: "var(--card-bg)" }}
                            >
                                <div className="flex items-center gap-3 pb-5 mb-5 border-b border-[var(--border-color)]">
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                                        style={{ backgroundColor: `${amazonOrange}15` }}
                                    >
                                        <Icon aria-hidden="true" className="w-6 h-6" style={{ color: "var(--accent-orange-text)" }} />
                                    </div>
                                    <h3 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>
                                        {cat.label}
                                    </h3>
                                </div>

                                <ul className="space-y-4">
                                    {cat.tools.map((tool) => (
                                        <li key={tool.name} className="flex items-center gap-4">
                                            {/* No white tile behind the logo (user, 1 Dec 2026: "remove the white background", then "remove the border from it"); each mark reads on both themes except the dark marks that vanish on the dark card (Amazon's black "a", Helium 10's navy bars, Jungle Scout's black "J"), which keep a white tile (lightTile). */}
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${tool.lightTile ? "bg-white" : ""}`}>
                                                <Image
                                                    src={tool.logo}
                                                    alt={tool.name}
                                                    width={32}
                                                    height={32}
                                                    className="w-8 h-8 object-contain"
                                                />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
                                                    {tool.name}
                                                </p>
                                                <p className="text-sm" style={{ color: "var(--secondary-text)" }}>
                                                    {tool.description}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
