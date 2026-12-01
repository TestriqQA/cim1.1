"use client";

import { Search, ShoppingCart, Video, LayoutTemplate, Smartphone, Sparkles, CheckCircle2, LayoutGrid } from "lucide-react";
import Link from "next/link";

export default function ServiceOverview() {
    // Google Ads brand colors
    const googleBlue = "#4285f4";
    const googleGreen = "#34a853";
    const googleYellow = "#fbbc04";
    const googleRed = "#ea4335";

    // Map brand hue → theme-aware text token (WCAG-safe in light & dark)
    const textAccent = (c: string) =>
        c === googleBlue ? "var(--accent-google-text)" :
        c === googleGreen ? "var(--accent-green-text)" :
        c === googleYellow ? "var(--accent-amber-text)" :
        c === googleRed ? "var(--accent-red-text)" : c;

    // Icons match the hero's campaign tiles (same service, same icon): Display
    // LayoutTemplate (was Monitor), YouTube Video (was Play), Performance Max
    // Sparkles (was Rocket). Highlights renamed to Google's current products
    // (user, 1 Dec 2026): Smart Shopping -> Performance Max for retail (merged
    // 2022), Discovery ads -> Demand Gen ads (renamed 2023-24). "fill" is the
    // icon tile's hover colour, a darker shade so the white icon stays >= 5:1.
    const services = [
        {
            icon: Search,
            title: "Search Campaigns",
            description: "Appear at the top of Google when users search for your products or services.",
            highlights: ["Keyword targeting", "Ad extensions", "Quality Score optimization"],
            color: googleBlue,
            fill: "#1a56c4",
        },
        {
            icon: LayoutTemplate,
            title: "Display Network",
            description: "Reach 90% of internet users with visually engaging banner ads across millions of websites.",
            highlights: ["Remarketing", "Audience targeting", "Responsive ads"],
            color: googleGreen,
            fill: "#1e7e34",
        },
        {
            icon: ShoppingCart,
            title: "Shopping Ads",
            description: "Showcase your products with images, prices, and reviews directly in search results.",
            highlights: ["Product feed optimization", "Performance Max for retail", "Local inventory"],
            color: googleYellow,
            fill: "#8a5a00",
        },
        {
            icon: Video,
            title: <Link href="/services/performance-marketing/youtube-ads" className="hover:text-[var(--primary)] transition-colors">YouTube Ads</Link>,
            description: "Engage audiences with video ads on the world's second-largest search engine.",
            highlights: ["Skippable ads", "Bumper ads", "Demand Gen ads"],
            color: googleRed,
            fill: "#c5221f",
        },
        {
            icon: Sparkles,
            title: "Performance Max",
            description: "AI-powered campaigns that optimize across all Google channels automatically.",
            highlights: ["Smart bidding", "Asset automation", "Cross-channel reach"],
            color: googleBlue,
            fill: "#1a56c4",
        },
        {
            icon: Smartphone,
            title: <Link href="/services/mobile-app-development" className="hover:text-[var(--primary)] transition-colors">App Campaigns</Link>,
            description: "Drive app installs and engagement across Google's entire ecosystem.",
            highlights: ["Install campaigns", "Engagement ads", "Pre-registration"],
            color: googleGreen,
            fill: "#1e7e34",
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--background)", borderColor: "#555555" }}
        >
            {/* Background Animation */}

            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                {/* Header */}
                <div className="text-center mb-10 md:mb-12">
                    {/* Section pill (user, 1 Dec 2026: every section gets one), the standard Our Service icon. */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${googleBlue}15`,
                            borderColor: `${googleBlue}40`,
                        }}
                    >
                        <LayoutGrid className="w-4 h-4" style={{ color: "var(--accent-google-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-google-text)" }}>
                            Our Service
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Google Ads <span style={{ color: "var(--accent-google-text)" }}>Services</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Full-spectrum Google advertising expertise to capture demand across every touchpoint.
                    </p>
                </div>

                {/* Open cards (user, 1 Dec 2026: "redesign Our Service, something
                    simple and good"; chose A). Everything is visible: icon, title,
                    description, a divider and the 3 highlights as ticks. The old
                    cards showed the highlights only on mouse hover (phones never
                    saw them) and added a coloured shadow, a gradient wash, an icon
                    tilt and a bottom bar; all removed. Hover is calm: the border
                    takes the card's colour and the icon tile fills. Cards in a row
                    share its height (grid stretch); phone cards fit their text. */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, idx) => {
                        const Icon = service.icon;
                        return (
                            <div
                                key={idx}
                                className="group h-full flex flex-col p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-[var(--svc-color)]"
                                style={{ backgroundColor: "var(--card-bg)", ["--svc-color" as string]: `${service.color}99`, ["--svc-fill" as string]: service.fill }}
                            >
                                <div
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[var(--svc-fill)]"
                                    style={{ backgroundColor: `${service.color}15` }}
                                >
                                    <Icon aria-hidden="true" className="w-7 h-7 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: textAccent(service.color) }} />
                                </div>

                                <h3 className="text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
                                    {service.title}
                                </h3>
                                <p className="leading-relaxed flex-1" style={{ color: "var(--secondary-text)" }}>
                                    {service.description}
                                </p>

                                <ul className="mt-5 pt-5 border-t border-[var(--border-color)] space-y-2.5">
                                    {service.highlights.map((highlight) => (
                                        <li key={highlight} className="flex items-start gap-2.5 text-sm font-medium" style={{ color: "var(--foreground)" }}>
                                            <CheckCircle2 aria-hidden="true" className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: textAccent(service.color) }} />
                                            {highlight}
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
