"use client";

import Link from "next/link";
import { FileText, MessageSquare, UserPlus, Sparkles, Video, Image, CheckCircle2, LayoutGrid } from "lucide-react";

export default function ServiceOverview() {
    // LinkedIn brand color; "fill" is the icon tile's hover colour (white icon 5.7:1)
    const linkedInBlue = "#0a66c2";
    const fill = "#0a66c2";

    // Message Ads formats: "InMail" dropped. Sponsored InMail is LinkedIn's old
    // name for Message Ads, which the list already names.
    const services = [
        {
            icon: FileText,
            title: "Sponsored Content",
            description: "Native ads in the LinkedIn feed that look and feel like organic content.",
            formats: ["Single Image", "Carousel", "Video", "Document"],
            bestFor: "Brand awareness & thought leadership",
        },
        {
            icon: MessageSquare,
            title: "Message Ads",
            description: "Direct messages to prospects' LinkedIn inbox with personalized CTAs.",
            formats: ["Conversation Ads", "Message Ads"],
            bestFor: "Lead generation & event promotion",
        },
        {
            icon: UserPlus,
            title: <Link href="/services/web-design-development/landing-pages" className="hover:text-[var(--primary)] transition-colors">Lead Gen Forms</Link>,
            description: "Pre-filled forms that capture leads without leaving LinkedIn.",
            formats: ["Sponsored Content", "Message Ads", "Dynamic Ads"],
            bestFor: "High-quality B2B lead capture",
        },
        {
            icon: Sparkles,
            title: "Dynamic Ads",
            description: "Personalized ads using member profile data for higher engagement.",
            formats: ["Follower Ads", "Spotlight Ads", "Jobs Ads"],
            bestFor: "Personalization at scale",
        },
        {
            icon: Video,
            title: <Link href="/services/social-media-marketing-services/video-marketing-agency" className="hover:text-[var(--primary)] transition-colors">Video Ads</Link>,
            description: "Engaging video content to tell your brand story and drive action.",
            formats: ["In-feed Video", "Video Carousel", "Connected TV"],
            bestFor: "Brand storytelling & engagement",
        },
        {
            icon: Image,
            title: "Text & Display Ads",
            description: "Simple PPC ads shown in the right rail and top banner.",
            formats: ["Text Ads", "Spotlight Ads", "Display Ads"],
            bestFor: "Cost-effective awareness",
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
                            backgroundColor: `${linkedInBlue}15`,
                            borderColor: `${linkedInBlue}40`,
                        }}
                    >
                        <LayoutGrid className="w-4 h-4" style={{ color: "var(--accent-linkedin-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-linkedin-text)" }}>
                            Our Service
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        LinkedIn Ads <span style={{ color: "var(--accent-linkedin-text)" }}>Formats</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Every ad format optimized for B2B lead generation and brand building.
                    </p>
                </div>

                {/* Open cards (ported from the approved Google Ads Our Service).
                    Everything is visible: icon, title, description, the "Best for"
                    line, a divider and the formats as ticks. Removed: the lift,
                    shadow, sliding wash, icon bounce, bottom bar and the
                    hover-only chip colours. Hover is calm: blue border, icon tile
                    fills. Cards in a row share its height. */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, idx) => {
                        const Icon = service.icon;
                        return (
                            <div
                                key={idx}
                                className="group h-full flex flex-col p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-(--rd-brand-text)/60"
                                style={{ backgroundColor: "var(--card-bg)", ["--svc-fill" as string]: fill }}
                            >
                                <div
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[var(--svc-fill)]"
                                    style={{ backgroundColor: `${linkedInBlue}15` }}
                                >
                                    <Icon aria-hidden="true" className="w-7 h-7 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: "var(--accent-linkedin-text)" }} />
                                </div>

                                <h3 className="text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
                                    {service.title}
                                </h3>
                                <div className="flex-1">
                                    <p className="leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                                        {service.description}
                                    </p>
                                    <p className="text-sm mt-3" style={{ color: "var(--secondary-text)" }}>
                                        <span className="font-semibold" style={{ color: "var(--accent-linkedin-text)" }}>Best for:</span> {service.bestFor}
                                    </p>
                                </div>

                                <ul className="mt-5 pt-5 border-t border-[var(--border-color)] space-y-2.5">
                                    {service.formats.map((format) => (
                                        <li key={format} className="flex items-start gap-2.5 text-sm font-medium" style={{ color: "var(--foreground)" }}>
                                            <CheckCircle2 aria-hidden="true" className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "var(--accent-linkedin-text)" }} />
                                            {format}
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
