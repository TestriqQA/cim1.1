"use client";

import Link from "next/link";
import { Facebook, Instagram, MessageCircle, Globe, Smartphone, ShoppingBag, CheckCircle2, LayoutGrid } from "lucide-react";

export default function ServiceOverview() {
    // Meta brand colors
    const metaBlue = "#1877f2";
    const metaPurple = "#8b5cf6";

    // Theme-aware token for the brand hue when used as TEXT (backgrounds keep the raw hue)
    const textAccent = (hex: string) => ({
        "#1877f2": "var(--accent-meta-text)",
        "#0084ff": "var(--accent-meta-text)",
        "#e4405f": "var(--accent-pink-text)",
        "#8b5cf6": "var(--accent-violet-text)",
        "#00b894": "var(--accent-teal-text)",
        "#6c5ce7": "var(--accent-violet-text)",
    }[hex.toLowerCase()] ?? hex);

    // Icons match the hero's platform tiles (same platform, same icon).
    // Highlights renamed to Meta's current names: News Feed Ads -> Feed Ads
    // (News Feed renamed Feed in 2022), Dynamic Ads -> Advantage+ catalog ads
    // (renamed 2022). "fill" is the icon tile's hover colour, a darker shade so
    // the white icon stays >= 5:1.
    const services = [
        {
            icon: Facebook,
            title: <Link href="/services/social-media-marketing-services/facebook-marketing-services" className="hover:text-[var(--primary)] transition-colors">Facebook Ads</Link>,
            description: "Reach 2.9B monthly active users with precision-targeted campaigns.",
            features: ["Feed Ads", "Stories", "Marketplace", "Video Ads"],
            color: metaBlue,
            fill: "#1462cc",
        },
        {
            icon: Instagram,
            title: <Link href="/services/social-media-marketing-services/instagram-marketing-services" className="hover:text-[var(--primary)] transition-colors">Instagram Ads</Link>,
            description: "Engage visual-first audiences with stunning creative formats.",
            features: ["Reels Ads", "Stories", "Feed Posts", "Explore Ads"],
            color: "#E4405F",
            fill: "#be185d",
        },
        {
            icon: MessageCircle,
            title: "Messenger Ads",
            description: "Start conversations that convert with Click-to-Messenger campaigns.",
            features: ["Sponsored Messages", "Click-to-Chat", "Story Ads", "Inbox Ads"],
            color: "#0084FF",
            fill: "#0062cc",
        },
        {
            icon: Globe,
            title: "Audience Network",
            description: "Extend your reach beyond Meta to thousands of partner apps and sites.",
            features: ["Native Ads", "Banner Ads", "Interstitials", "Rewarded Video"],
            color: metaPurple,
            fill: "#6d28d9",
        },
        {
            icon: ShoppingBag,
            title: <Link href="/services/seo-services/ecommerce-seo-services" className="hover:text-[var(--primary)] transition-colors">Advantage+ Shopping</Link>,
            description: "AI-powered campaigns that automatically optimize for e-commerce sales.",
            features: ["Catalog Sales", "Advantage+ catalog ads", "Collection Ads", "Shop Ads"],
            color: "#00B894",
            fill: "#0f766e",
        },
        {
            icon: Smartphone,
            title: <Link href="/services/mobile-app-development" className="hover:text-[var(--primary)] transition-colors">App Install Campaigns</Link>,
            description: "Drive quality app installs and in-app conversions at scale.",
            features: ["App Installs", "App Events", "Value Optimization", "Playable Ads"],
            color: "#6C5CE7",
            fill: "#4c3fc4",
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
                            backgroundColor: `${metaBlue}15`,
                            borderColor: `${metaBlue}40`,
                        }}
                    >
                        <LayoutGrid className="w-4 h-4" style={{ color: "var(--accent-meta-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-meta-text)" }}>
                            Our Service
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Meta Ads <span style={{ color: "var(--accent-meta-text)" }}>Services</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Full-funnel advertising across the entire Meta ecosystem.
                    </p>
                </div>

                {/* Open cards, as on Google Ads: icon, title, description, a divider
                    and the 4 features as ticks, all visible. Removed: the lift and
                    scale, coloured shadow, gradient wash, icon tilt, ping and bottom
                    bar. Hover is calm: the border takes the card's colour and the
                    icon tile fills. */}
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
                                    {service.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-2.5 text-sm font-medium" style={{ color: "var(--foreground)" }}>
                                            <CheckCircle2 aria-hidden="true" className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: textAccent(service.color) }} />
                                            {feature}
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
