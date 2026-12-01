"use client";

import Link from "next/link";
import { Hash, MessageSquare, Video, Megaphone, Users, BarChart3, CheckCircle2, LayoutGrid } from "lucide-react";

export default function ServiceOverview() {

    // Open cards (matches the approved Google Ads Our Service, 1 Dec 2026).
    // Amplify Sponsorships now uses Megaphone (was Zap, which also marked
    // "High Velocity" and "Setup & Pixel"); the hero tiles use the same icons.
    // "Tweet" -> "post": X renamed tweets to posts in 2023.
    const services = [
        {
            icon: Hash,
            title: <Link href="/services/web-design-development/branding-services" className="hover:text-[var(--primary)] transition-colors">Trend Takeover</Link>,
            description: "Own the #1 spot on the Explore tab for 24 hours. Maximum impact for launches.",
            highlight: "Massive Reach",
        },
        {
            icon: Video,
            title: <Link href="/services/social-media-marketing-services/video-marketing-agency" className="hover:text-[var(--primary)] transition-colors">Vertical Video Ads</Link>,
            description: "Immersive, full-screen video ads that captivate users in the feed.",
            highlight: "High Engagement",
        },
        {
            icon: MessageSquare,
            title: <Link href="/services/social-media-marketing-services" className="hover:text-[var(--primary)] transition-colors">Conversation Ads</Link>,
            description: "Prompt users to post about your brand with customizable hashtags and buttons.",
            highlight: "Viral Potential",
        },
        {
            icon: Megaphone,
            title: "Amplify Sponsorships",
            description: "Align your brand with premium video content from top publishers.",
            highlight: "Brand Safety",
        },
        {
            icon: Users,
            title: "Follower Campaigns",
            description: "Grow your community by promoting your account to interested users.",
            highlight: "Community Growth",
        },
        {
            icon: BarChart3,
            title: <Link href="/services/performance-marketing" className="hover:text-[var(--primary)] transition-colors">Performance Ads</Link>,
            description: "Drive lower-funnel results like app installs and website clicks.",
            highlight: "Measurable ROI",
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t border-gray-400 dark:border-gray-800"
            style={{
                backgroundColor: "var(--background)",
            }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div className="text-center mb-10 md:mb-12">
                    {/* Section pill (every section gets one), the standard Our Service icon. */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: "color-mix(in srgb, var(--foreground) 8%, transparent)",
                            borderColor: "color-mix(in srgb, var(--foreground) 22%, transparent)",
                        }}
                    >
                        <LayoutGrid className="w-4 h-4" style={{ color: "var(--foreground)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                            Our Service
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Formats that Stop the Scroll
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Innovative ad solutions designed for real-time engagement.
                    </p>
                </div>

                {/* Open cards: icon tile, title, description, a divider and the
                    highlight as a tick. Removed: the lift, shadow and useState hover.
                    Hover is calm: border and icon tile take the text colour (black/white, X's logo colours). */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, idx) => {
                        const Icon = service.icon;
                        return (
                            <div
                                key={idx}
                                className="group h-full flex flex-col p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-[var(--foreground)]/40"
                                style={{ backgroundColor: "var(--card-bg)" }}
                            >
                                <div
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[var(--foreground)]"
                                    style={{ backgroundColor: "color-mix(in srgb, var(--foreground) 8%, transparent)" }}
                                >
                                    <Icon aria-hidden="true" className="w-7 h-7 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-[var(--background)]" style={{ color: "var(--foreground)" }} />
                                </div>

                                <h3 className="text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
                                    {service.title}
                                </h3>
                                <p className="leading-relaxed flex-1" style={{ color: "var(--secondary-text)" }}>
                                    {service.description}
                                </p>

                                <ul className="mt-5 pt-5 border-t border-[var(--border-color)] space-y-2.5">
                                    <li className="flex items-start gap-2.5 text-sm font-medium" style={{ color: "var(--foreground)" }}>
                                        <CheckCircle2 aria-hidden="true" className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "var(--foreground)" }} />
                                        {service.highlight}
                                    </li>
                                </ul>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
