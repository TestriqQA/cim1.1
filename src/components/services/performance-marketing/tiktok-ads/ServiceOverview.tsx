"use client";

import Link from "next/link";
import { Play, Video, Sparkles, Hash, ShoppingBag, CheckCircle2, LayoutGrid, Magnet } from "lucide-react";

export default function ServiceOverview() {
    // TikTok brand colors
    const tiktokPink = "#ff0050";
    const tiktokCyan = "#00f2ea";

    // Map brand color -> theme-aware text token (contrast-safe in light & dark)
    const textAccent = (c: string) =>
        c === tiktokCyan ? "var(--accent-cyan-text)" : "var(--accent-pink-text)";

    // "fill" is the icon tile's hover colour, a darker shade of the card's
    // colour so the white icon stays >= 5:1 (pink #d6004a 5.3:1, cyan #0e7490
    // 5.4:1). Branded Hashtag Challenge now uses Hash (was Megaphone), the same
    // icon as its hero tile.
    const services = [
        {
            icon: Play,
            title: "In-Feed Ads",
            description: <><Link href="/services/social-media-marketing-services/video-marketing-agency" className="underline underline-offset-2 hover:text-[var(--primary)] transition-colors">Native video ads</Link> that appear in users&apos; For You feed with full-screen immersive experience.</>,
            highlights: ["Up to 60s video", "CTA buttons", "Sound-on default", "Full-screen"],
            color: tiktokPink,
            fill: "#d6004a",
        },
        {
            icon: Video,
            title: "TopView Ads",
            description: "Premium placement as the first video users see when opening TikTok.",
            highlights: ["60s video", "100% SOV", "Max visibility", "Sound-on"],
            color: tiktokCyan,
            fill: "#0e7490",
        },
        {
            icon: Sparkles,
            title: "Spark Ads",
            description: "Boost organic TikTok posts from your account or creators for authentic engagement.",
            highlights: ["Native feel", "Creator content", "Social proof", "Duets enabled"],
            color: tiktokPink,
            fill: "#d6004a",
        },
        {
            icon: Hash,
            title: "Branded Hashtag Challenge",
            description: "Create viral challenges that encourage user-generated content with your brand.",
            highlights: ["UGC driven", "Viral potential", "Custom page", "6-day run"],
            color: tiktokCyan,
            fill: "#0e7490",
        },
        {
            icon: ShoppingBag,
            title: <Link href="/services/web-design-development/shopify-development-services" className="hover:text-[var(--primary)] transition-colors">Shopping Ads</Link>,
            description: "Drive e-commerce sales with product-focused video ads and catalog integration.",
            highlights: ["Product tags", "Catalog sync", "Shop now CTA", "Dynamic ads"],
            color: tiktokPink,
            fill: "#d6004a",
        },
        {
            icon: Magnet,
            title: <Link href="/services/web-design-development/landing-pages" className="hover:text-[var(--primary)] transition-colors">Lead Generation</Link>,
            description: "Capture leads directly within TikTok with native instant forms.",
            highlights: ["Instant forms", "Pre-filled data", "CRM integration", "Low friction"],
            color: tiktokCyan,
            fill: "#0e7490",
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
                            backgroundColor: `${tiktokPink}15`,
                            borderColor: `${tiktokPink}40`,
                        }}
                    >
                        <LayoutGrid className="w-4 h-4" style={{ color: "var(--accent-pink-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-pink-text)" }}>
                            Our Service
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        TikTok Ads <span style={{ color: "var(--accent-pink-text)" }}>Services</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Full-funnel advertising for the world&apos;s most engaging platform.
                    </p>
                </div>

                {/* Open cards (as on Google Ads). Everything is visible: icon,
                    title, description, a divider and the 4 highlights as ticks.
                    Removed: the hover lift + scale, coloured glow shadow, icon
                    pulse/scale, the wave-animated chips and the bottom neon line
                    (and the useState that drove them). Hover is calm: the border
                    takes the card's colour and the icon tile fills. */}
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
