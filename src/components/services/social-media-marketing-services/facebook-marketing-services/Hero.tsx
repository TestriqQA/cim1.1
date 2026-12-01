"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    ArrowRight,
    ChevronRight,
    Target,
    BarChart3,
    Facebook,
    BadgeCheck,
    Newspaper,
    Camera,
    MessageCircle,
    Network,
    Video,
    GalleryVerticalEnd,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Facebook blue (#1877F2) is used for tints only: white on it is 4.2:1.
// Solid fills use the darker #0a58ca (white 6.6:1), hover #08469f.
const FB_BLUE = "#1877F2";
const FB_FILL = "#0a58ca";

const stats = [
    { value: "3B+", label: "Daily Active Users" },
    { value: "Strong", label: "Avg. ROAS" },
    { value: "Significant", label: "Lower CPA" },
];

const highlights: { icon: LucideIcon; title: string; text: string }[] = [
    { icon: Target, title: "Precision Targeting", text: "10,000+ Interests" },
    { icon: BarChart3, title: "Advanced Analytics", text: "Real-time Insights" },
];

// Same icons as the Our Service cards for the same things (Reels = Video, Messenger = MessageCircle).
// pos: the chip's centre on the outer ring (radius 40% of the square), from sm up.
const platforms: { icon: LucideIcon; name: string; pos: string }[] = [
    { icon: Newspaper, name: "Facebook Feed", pos: "sm:left-[50%] sm:top-[10%]" },
    { icon: Camera, name: "Instagram", pos: "sm:left-[84.6%] sm:top-[30%]" },
    { icon: MessageCircle, name: "Messenger", pos: "sm:left-[84.6%] sm:top-[70%]" },
    { icon: Network, name: "Audience Network", pos: "sm:left-[50%] sm:top-[89%]" }, // 89%: its label wraps to 2 lines (88px tall), so it fits at 1024
    { icon: Video, name: "Reels", pos: "sm:left-[15.4%] sm:top-[70%]" },
    { icon: GalleryVerticalEnd, name: "Stories", pos: "sm:left-[15.4%] sm:top-[30%]" },
];

export default function Hero() {
    // paused: stopped by a click (sticky, a second click restarts). hovered: the pointer is on the logo or a card.
    const [paused, setPaused] = useState(false);
    const [hovered, setHovered] = useState(false);
    const stopped = paused || hovered;

    return (
        <section
            className="relative pt-14 pb-16 transition-colors duration-300 overflow-hidden"
            style={{ backgroundColor: "var(--background)" }}
        >
            {/* Grid Pattern */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `linear-gradient(${FB_BLUE} 1px, transparent 1px), linear-gradient(90deg, ${FB_BLUE} 1px, transparent 1px)`,
                        backgroundSize: "40px 40px",
                    }}
                />
            </div>

            <div className="mx-auto px-4 sm:px-6 md:px-12 xl:px-20 relative z-10">
                <div className="grid lg:grid-cols-2 gap-10 md:gap-12 lg:gap-20 items-center">
                    {/* Text Content */}
                    <div className="space-y-6 text-center lg:text-left">
                        {/* Breadcrumbs */}
                        <nav className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 text-sm" style={{ color: "var(--secondary-text)" }}>
                            <Link href="/" className="hover:underline">Home</Link>
                            <ChevronRight className="w-4 h-4" />
                            <Link href="/services" className="hover:underline">Services</Link>
                            <ChevronRight className="w-4 h-4" />
                            <Link href="/services/social-media-marketing-services" className="hover:underline">Social Media</Link>
                            <ChevronRight className="w-4 h-4" />
                            <span style={{ color: "var(--accent-facebook-text)" }}>Facebook Ads</span>
                        </nav>

                        {/* Badge */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border"
                            style={{
                                background: "rgba(24, 119, 242, 0.1)",
                                borderColor: "rgba(24, 119, 242, 0.3)",
                            }}
                        >
                            <Facebook className="w-4 h-4" style={{ color: "var(--accent-facebook-text)" }} />
                            <span className="text-sm font-semibold" style={{ color: "var(--accent-facebook-text)" }}>
                                Meta Business Partner
                            </span>
                        </div>

                        {/* Title */}
                        <h1
                            className="text-balance text-3xl sm:text-4xl md:text-5xl font-bold leading-tight"
                            style={{ color: "var(--foreground)" }}
                        >
                            Scale Your Business with{" "}
                            <span style={{ color: "var(--accent-facebook-text)" }}>
                                Expert Facebook Marketing Services
                            </span>
                        </h1>

                        <p className="text-base sm:text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0" style={{ color: "var(--secondary-text)" }}>
                            Master your presence on the world&apos;s largest social network with a Facebook marketing agency that prioritizes ROI over vanity metrics. In the competitive <Link href="/blog/category/digital-marketing" className="text-[var(--accent-facebook-text)] hover:underline underline underline-offset-2">digital landscape</Link> of 2026, simply &quot;posting&quot; isn&apos;t enough. You need an expert Facebook marketing company that leverages the latest Meta AI algorithms and <Link href="/services/seo-services/seo-content-writing-services" className="text-[var(--accent-facebook-text)] hover:underline underline underline-offset-2">high-E-E-A-T content</Link> principles to drive measurable growth.
                        </p>

                        {/* Feature Pills: 2x2 on phones, a wrapping row from sm */}
                        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center lg:justify-start sm:gap-3">
                            {[
                                "Lead Generation",
                                "Retargeting",
                                "Lookalike Audiences",
                                "Conversion Tracking",
                            ].map((feature) => (
                                <div
                                    key={feature}
                                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-left sm:rounded-full sm:px-4"
                                    style={{ backgroundColor: "var(--card-bg)" }}
                                >
                                    <BadgeCheck className="w-4 h-4 shrink-0" style={{ color: "var(--accent-facebook-text)" }} aria-hidden="true" />
                                    <span className="text-xs sm:text-sm font-medium" style={{ color: "var(--foreground)" }}>{feature}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
                            <Link
                                href="/contact"
                                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold text-white transition-all transform hover:scale-105 bg-[#0a58ca] hover:bg-[#08469f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0a58ca]"
                            >
                                Get Free Audit
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Link>

                            <Link
                                href="#process"
                                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold border transition-all hover:bg-accent"
                                style={{
                                    borderColor: "var(--border-color)",
                                    color: "var(--foreground)",
                                    backgroundColor: "var(--card-bg)",
                                }}
                            >
                                Our Process
                            </Link>
                        </div>

                        {/* Stats: bento cards, the long value spans both columns on phones */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                            {stats.map((stat, idx) => (
                                <div
                                    key={stat.label}
                                    className={`rounded-2xl px-3 py-3 sm:px-4 sm:py-4 text-center lg:text-left ${idx === 2 ? "col-span-2 sm:col-span-1" : ""}`}
                                    style={{ backgroundColor: "var(--card-bg)" }}
                                >
                                    <p className="text-xl sm:text-2xl font-bold" style={{ color: "var(--accent-facebook-text)" }}>{stat.value}</p>
                                    <p className="text-xs sm:text-sm" style={{ color: "var(--secondary-text)" }}>{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: orbit. The logo sits inside two rings with the 6 platforms placed around the outer ring
                        (6 points, 60 degrees apart, radius 40%). Below sm the rings go: logo centred, the platforms a 2x3 grid under it. */}
                    <div className="flex flex-col gap-4 sm:gap-6">
                        <p className="text-sm font-semibold text-center" style={{ color: "var(--accent-facebook-text)" }}>
                            Meta Platforms We Manage
                        </p>

                        <div className="relative mx-auto w-full sm:max-w-[28rem] sm:aspect-square">
                            {/* Rings: turn with the platforms (same speed and pause). The inner one is dotted so its turning shows. */}
                            <div
                                className="hidden sm:block absolute inset-[10%] rounded-full border border-dashed sm:animate-[spin_60s_linear_infinite] motion-reduce:!animate-none"
                                style={{ borderColor: "rgba(24, 119, 242, 0.3)", animationPlayState: stopped ? "paused" : "running" }}
                                aria-hidden="true"
                            />
                            <div
                                className="hidden sm:block absolute inset-[26%] rounded-full border-2 border-dotted sm:animate-[spin_60s_linear_infinite] motion-reduce:!animate-none"
                                style={{ borderColor: "rgba(24, 119, 242, 0.25)", animationPlayState: stopped ? "paused" : "running" }}
                                aria-hidden="true"
                            />

                            {/* Logo: clicking it (or any platform card) stops the orbit; clicking again restarts it. */}
                            <button
                                type="button"
                                onClick={() => setPaused((p) => !p)}
                                onMouseEnter={() => setHovered(true)}
                                onMouseLeave={() => setHovered(false)}
                                aria-pressed={paused}
                                aria-label={paused ? "Restart the platform orbit" : "Stop the platform orbit"}
                                className="relative block mx-auto w-35 h-35 rounded-full cursor-default sm:cursor-pointer sm:absolute sm:inset-0 sm:m-auto sm:w-[42.5%] sm:h-[42.5%] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-[#0a58ca]"
                            >
                                <Image
                                    src="/images/techstack_logos/facebook-hero-img.png"
                                    alt="Facebook Advertising"
                                    fill
                                    sizes="(min-width: 640px) 200px, 140px"
                                    className="object-contain"
                                    priority
                                />
                            </button>

                            {/* Platforms. From sm the whole ring turns clockwise (one turn per 60s, linear) and each
                                card turns back at the same speed so its text stays upright. A click on the logo or a
                                card toggles a sticky stop, and the ring also pauses while the pointer is on the logo or a card; reduced-motion users get no movement. Below sm: a 2x3 grid. */}
                            <ul className={`mt-4 grid grid-cols-2 auto-rows-fr gap-2 sm:mt-0 sm:block sm:absolute sm:inset-0 sm:pointer-events-none sm:animate-[spin_60s_linear_infinite] motion-reduce:!animate-none`}
                                style={{ animationPlayState: stopped ? "paused" : "running" }}
                            >
                                {platforms.map(({ icon: Icon, name, pos }) => (
                                    <li
                                        key={name}
                                        className={`flex sm:pointer-events-auto sm:absolute sm:w-28 sm:-translate-x-1/2 sm:-translate-y-1/2 ${pos}`}
                                    >
                                        <button
                                            type="button"
                                            onClick={() => setPaused((p) => !p)}
                                            onMouseEnter={() => setHovered(true)}
                                            onMouseLeave={() => setHovered(false)}
                                            aria-pressed={paused}
                                            className={`group flex w-full flex-col items-center justify-center gap-1.5 px-1 py-2.5 rounded-2xl text-center cursor-default sm:cursor-pointer sm:animate-[spin_60s_linear_infinite_reverse] motion-reduce:!animate-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a58ca]`}
                                            style={{ backgroundColor: "var(--card-bg)", animationPlayState: stopped ? "paused" : "running" }}
                                        >
                                            <span
                                                className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-200 group-hover:!bg-[#0a58ca] group-hover:!text-white"
                                                style={{ backgroundColor: "rgba(24, 119, 242, 0.12)", color: "var(--accent-facebook-text)" }}
                                            >
                                                <Icon className="w-4 h-4" aria-hidden="true" />
                                            </span>
                                            <span className="text-[11px] min-[375px]:text-xs font-medium leading-tight" style={{ color: "var(--foreground)" }}>
                                                {name}
                                            </span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Highlights */}
                        <div className="grid grid-cols-2 gap-2 sm:gap-3">
                            {highlights.map(({ icon: Icon, title, text }) => (
                                <div
                                    key={title}
                                    className="group flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-2xl"
                                    style={{ backgroundColor: "var(--card-bg)" }}
                                >
                                    <div
                                        className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl flex items-center justify-center text-white transition-colors duration-200 group-hover:!bg-[#08469f]"
                                        style={{ backgroundColor: FB_FILL }}
                                    >
                                        <Icon className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <p className="text-sm sm:text-base font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
                                            {title}
                                        </p>
                                        <p className="text-xs sm:text-sm" style={{ color: "var(--secondary-text)" }}>
                                            {text}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
