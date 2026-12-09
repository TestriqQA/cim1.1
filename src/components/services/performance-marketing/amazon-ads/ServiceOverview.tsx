"use client";

import Link from "next/link";
import { ShoppingBag, Megaphone, Monitor, Video, Store, Target, LayoutGrid } from "lucide-react";

export default function ServiceOverview() {
    // Amazon brand colors
    const amazonOrange = "#FF9900";
    const amazonBlue = "#232F3E";

    // Per-card colours, theme-safe. Orange cards: orange tint, the orange text
    // token, hover fill #c2410c (white icon 5.2:1). Navy cards: Amazon's navy is
    // invisible on the dark theme, so the tint and icon follow --foreground and
    // the hover fill is the navy itself (white icon 13:1).
    const tones = {
        orange: {
            tint: `${amazonOrange}15`,
            text: "var(--accent-orange-text)",
            border: `${amazonOrange}99`,
            fill: "#c2410c",
        },
        navy: {
            tint: "color-mix(in srgb, var(--foreground) 8%, transparent)",
            text: "var(--foreground)",
            border: "color-mix(in srgb, var(--foreground) 45%, transparent)",
            fill: amazonBlue,
        },
    };

    // Icons match the hero's campaign tiles (same service, same icon).
    // Sponsored Brands is Megaphone (was LayoutGrid, now the section pill's icon).
    const services = [
        {
            icon: ShoppingBag,
            title: "Sponsored Products",
            description: "Promote individual product listings on search results and product pages.",
            tone: tones.orange,
        },
        {
            icon: Megaphone,
            title: "Sponsored Brands",
            description: "Showcase your brand and product portfolio with custom headlines.",
            tone: tones.navy,
        },
        // 9 Dec 2026 (user: "update all"): Amazon merged Sponsored Display, Amazon DSP
        // and Sponsored TV into Display, Video and Audio, and added Full-Funnel
        // Campaigns. Old names kept in the text so buyers who know them see the link.
        {
            icon: Monitor,
            title: "Display Ads",
            description: "Reach shoppers on and off Amazon (formerly Sponsored Display and Amazon DSP).",
            tone: tones.orange,
        },
        {
            icon: Store,
            title: "Amazon Stores",
            description: "Build a dedicated multi-page brand destination on Amazon.",
            tone: tones.navy,
        },
        {
            icon: Video,
            title: <Link href="/services/social-media-marketing-services/video-marketing-agency" className="hover:text-[var(--primary)] transition-colors">Video Ads</Link>,
            description: "Engage shoppers with autoplay video in search results.",
            tone: tones.orange,
        },
        {
            icon: Target,
            title: "Full-Funnel Campaigns",
            description: "One AI-run campaign across search, display, video, and streaming TV.",
            tone: tones.navy,
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--background)", borderColor: "#555555" }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                {/* Header */}
                <div className="text-center mb-10 md:mb-12">
                    {/* Section pill (every section gets one), the standard Our Service icon. */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${amazonOrange}15`,
                            borderColor: `${amazonOrange}40`,
                        }}
                    >
                        <LayoutGrid className="w-4 h-4" style={{ color: "var(--accent-orange-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-orange-text)" }}>
                            Our Service
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Comprehensive{" "}
                        <span style={{ color: "var(--accent-orange-text)" }}>
                            Ad Solutions
                        </span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Full-funnel strategies to capture shoppers at every stage of their journey.
                    </p>
                </div>

                {/* Open cards (as the approved Google Ads Our Service): icon tile,
                    title, description. These cards have no highlight list, so there
                    is no divider or ticks. Removed: the lift, coloured shadow, top
                    "speed streak" bar, icon grow and the hover useState. Hover is
                    calm: the border takes the card's colour and the icon tile fills. */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, idx) => {
                        const Icon = service.icon;
                        return (
                            <div
                                key={idx}
                                className="group h-full flex flex-col p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-[var(--svc-color)]"
                                style={{ backgroundColor: "var(--card-bg)", ["--svc-color" as string]: service.tone.border, ["--svc-fill" as string]: service.tone.fill }}
                            >
                                <div
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[var(--svc-fill)]"
                                    style={{ backgroundColor: service.tone.tint }}
                                >
                                    <Icon aria-hidden="true" className="w-7 h-7 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: service.tone.text }} />
                                </div>

                                <h3 className="text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
                                    {service.title}
                                </h3>
                                <p className="leading-relaxed flex-1" style={{ color: "var(--secondary-text)" }}>
                                    {service.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
