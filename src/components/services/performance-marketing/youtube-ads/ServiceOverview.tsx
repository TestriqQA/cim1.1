"use client";

import Link from "next/link";
import { PlayCircle, Timer, Monitor, Video, Sparkles, CheckCircle2, LayoutGrid, ListVideo } from "lucide-react";

export default function ServiceOverview() {
    // YouTube brand colors
    const youtubeRed = "#FF0000";

    // Names updated to Google's current formats: "TrueView In-Stream" ->
    // "Skippable In-Stream Ads" (Google dropped the TrueView name in 2021),
    // "Video Discovery Ads" -> "In-Feed Video Ads" (renamed 2021). Icons match
    // the hero's format tiles (same format, same icon): Bumper Timer (was
    // Target, the 6-second format), Performance Max Sparkles (was BarChart).
    const services = [
        {
            icon: PlayCircle,
            title: "Skippable In-Stream Ads",
            description: "Skippable ads that play before, during, or after videos. Pay only when viewers watch.",
            features: ["Cost-effective", "Brand awareness", "Retargeting", "Flexible length"],
        },
        {
            icon: ListVideo,
            title: <Link href="/services/social-media-marketing-services/video-marketing-agency" className="hover:text-[var(--primary)] transition-colors">In-Feed Video Ads</Link>,
            description: "Promote your videos in search results and next to related videos.",
            features: ["High intent", "Subscriber growth", "Content promotion", "Native look"],
        },
        {
            icon: Timer,
            title: "Bumper Ads",
            description: "Unskippable 6-second ads designed for reach and frequency.",
            features: ["Quick impact", "High frequency", "Mobile-first", "Recall boost"],
        },
        {
            icon: Monitor,
            title: "Masthead Ads",
            description: "Premium placement on the YouTube homepage for maximum visibility.",
            features: ["Massive reach", "Launch events", "Cross-device", "Premium inventory"],
        },
        {
            icon: Video,
            title: "Non-Skippable Ads",
            description: "15-20 second ads that viewers must watch before their video.",
            features: ["High visibility", "Complete message", "Premium placement", "Brand lift"],
        },
        {
            icon: Sparkles,
            title: <Link href="/services/performance-marketing" className="hover:text-[var(--primary)] transition-colors">Performance Max</Link>,
            description: "Goal-based campaigns accessing all Google video inventory.",
            features: ["Automated bidding", "Cross-channel", "Conversion focus", "AI optimization"],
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
                            backgroundColor: `${youtubeRed}15`,
                            borderColor: `${youtubeRed}40`,
                        }}
                    >
                        <LayoutGrid className="w-4 h-4" style={{ color: "var(--accent-red-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-red-text)" }}>
                            Our Service
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        YouTube Ads{" "}
                        <span
                            className="text-transparent bg-clip-text"
                            style={{ backgroundImage: `linear-gradient(to right, ${youtubeRed}, #ff5555)` }}
                        >
                            Solutions
                        </span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Strategic video advertising formats for every stage of the funnel.
                    </p>
                </div>

                {/* Open cards (as the approved Google Ads Our Service): icon tile,
                    title, description, a divider and the 4 features as ticks.
                    Removed: the lift, red shadow, icon grow and bottom bar, and the
                    useState hover. Hover is calm: red border, icon tile fills
                    #c5221f (white icon 5.8:1). Cards in a row share its height. */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, idx) => {
                        const Icon = service.icon;
                        return (
                            <div
                                key={idx}
                                className="group h-full flex flex-col p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-[#FF0000]/60"
                                style={{ backgroundColor: "var(--card-bg)" }}
                            >
                                <div
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[#c5221f]"
                                    style={{ backgroundColor: `${youtubeRed}15` }}
                                >
                                    <Icon aria-hidden="true" className="w-7 h-7 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: "var(--accent-red-text)" }} />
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
                                            <CheckCircle2 aria-hidden="true" className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "var(--accent-red-text)" }} />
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
