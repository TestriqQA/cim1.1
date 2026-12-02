"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    ArrowRight,
    ChevronRight,
    Youtube,
    BadgeCheck,
    ThumbsUp,
    Globe,
    SkipForward,
    Tv,
    Timer,
    LayoutList,
    Smartphone,
    PanelTop,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

// YouTube red (#FF0000) is used for tints only: white on it is 4.0:1.
// Solid fills use the darker #cc0000 (white 5.9:1), hover #a30000 (white 8.2:1).
const YT_RED = "#FF0000";
const YT_FILL = "#cc0000";

const stats = [
    { value: "Significant", label: "Reduction in CPA" },
    { value: "High", label: "Client Retention" },
    { value: "Strong", label: "Traffic Growth" },
];

// The two floating cards of the old visual, kept word for word.
// ThumbsUp = engagement (Play reads like the "YouTube Ads & PPC" service icon), Globe = global audience.
const highlights: { icon: LucideIcon; title: string; text: string }[] = [
    { icon: ThumbsUp, title: "High Engagement", text: "Video First" },
    { icon: Globe, title: "Max Reach", text: "Global Audience" },
];

// The hero's own "YouTube Ad Formats We Master" list. Shorts = Smartphone, same as the "Shorts Strategy" service.
// pos: the chip's centre on the outer ring (radius 40% of the square), from sm up.
const formats: { icon: LucideIcon; name: string; pos: string; href?: string }[] = [
    { icon: SkipForward, name: "Skippable In-Stream", pos: "sm:left-[50%] sm:top-[11%]" }, // 11%: its label wraps to 2 lines, so it fits at 1024
    { icon: Tv, name: "Non-Skippable", pos: "sm:left-[84.6%] sm:top-[30%]" },
    { icon: Timer, name: "Bumper Ads", pos: "sm:left-[84.6%] sm:top-[70%]" },
    { icon: LayoutList, name: "In-Feed Ads", pos: "sm:left-[50%] sm:top-[90%]" },
    { icon: Smartphone, name: "Shorts Ads", pos: "sm:left-[15.4%] sm:top-[70%]", href: "/services/performance-marketing/youtube-ads" },
    { icon: PanelTop, name: "Masthead", pos: "sm:left-[15.4%] sm:top-[30%]" },
];

const chipClass =
    "group flex w-full flex-col items-center justify-center gap-1.5 px-1 py-2.5 rounded-2xl text-center sm:animate-[spin_60s_linear_infinite_reverse] motion-reduce:!animate-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cc0000]";

export default function Hero() {
    // paused: stopped by a click (sticky, a second click restarts). hovered: the pointer is on the logo or a chip.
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
                        backgroundImage: `linear-gradient(${YT_RED} 1px, transparent 1px), linear-gradient(90deg, ${YT_RED} 1px, transparent 1px)`,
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
                            <span style={{ color: "var(--accent-youtube-text)" }}>YouTube Marketing</span>
                        </nav>

                        {/* Badge */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border"
                            style={{
                                background: "rgba(255, 0, 0, 0.1)",
                                borderColor: "rgba(255, 0, 0, 0.3)",
                            }}
                        >
                            <Youtube className="w-4 h-4" style={{ color: "var(--accent-youtube-text)" }} />
                            <Link href="/about" className="text-sm font-semibold hover:underline" style={{ color: "var(--accent-youtube-text)" }}>
                                YouTube Marketing Partner
                            </Link>
                        </div>

                        {/* Title */}
                        <h1
                            className="text-balance text-3xl sm:text-4xl md:text-5xl font-bold leading-tight"
                            style={{ color: "var(--foreground)" }}
                        >
                            Elite{" "}
                            <span style={{ color: "var(--accent-youtube-text)" }}>
                                YouTube Marketing
                            </span>{" "}
                            Services
                        </h1>

                        <p className="text-base sm:text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0" style={{ color: "var(--secondary-text)" }}>
                            As a globally recognized YouTube marketing agency with deep collective expertise in <Link href="/services/performance-marketing" className="text-[var(--accent-youtube-text)] hover:underline underline underline-offset-2">digital growth</Link>, we don&apos;t just &quot;post videos&quot;, we engineer high-conversion ecosystems. Leveraging 2026 EEAT guidelines, we deliver YouTube marketing services that outrank, outperform, and outscale the competition.
                        </p>

                        {/* Feature Pills: 2 columns on phones (the 5th spans both), a wrapping row from sm */}
                        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center lg:justify-start sm:gap-3">
                            {[
                                "ROI-First Strategy",
                                "EEAT-Certified Content",
                                "Pro Channel Management",
                                "Advanced Video Marketing",
                                "Global Multilingual Reach",
                            ].map((feature, idx) => (
                                <div
                                    key={feature}
                                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-left sm:rounded-full sm:px-4 ${idx === 4 ? "col-span-2 justify-center sm:justify-start" : ""}`}
                                    style={{ backgroundColor: "var(--card-bg)" }}
                                >
                                    <BadgeCheck className="w-4 h-4 shrink-0" style={{ color: "var(--accent-youtube-text)" }} aria-hidden="true" />
                                    <span className="text-xs sm:text-sm font-medium" style={{ color: "var(--foreground)" }}>{feature}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Button */}
                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
                            <Link
                                href="/contact"
                                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold text-white transition-colors bg-[#cc0000] hover:bg-[#a30000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#cc0000]"
                            >
                                Book Your Free Audit Today
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Link>
                        </div>

                        {/* Stats: bento cards, the long value spans both columns on phones */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                            {stats.map((stat, idx) => (
                                <div
                                    key={stat.label}
                                    className={`rounded-2xl px-3 py-3 sm:px-4 sm:py-4 text-center lg:text-left ${idx === 0 ? "col-span-2 sm:col-span-1" : ""}`}
                                    style={{ backgroundColor: "var(--card-bg)" }}
                                >
                                    <p className="text-xl sm:text-2xl font-bold" style={{ color: "var(--accent-youtube-text)" }}>{stat.value}</p>
                                    <p className="text-xs sm:text-sm" style={{ color: "var(--secondary-text)" }}>{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: orbit. The logo sits inside two rings with the 6 ad formats placed around the outer ring
                        (6 points, 60 degrees apart, radius 40%). Below sm the rings go: logo centred, the formats a 2x3 grid under it. */}
                    <div className="flex flex-col gap-4 sm:gap-6">
                        <p className="text-sm font-semibold text-center" style={{ color: "var(--accent-youtube-text)" }}>
                            YouTube Ad Formats We Master
                        </p>

                        <div className="relative mx-auto w-full sm:max-w-[28rem] sm:aspect-square">
                            {/* Rings: turn with the formats (same speed and pause). The inner one is dotted so its turning shows. */}
                            <div
                                className="hidden sm:block absolute inset-[10%] rounded-full border border-dashed sm:animate-[spin_60s_linear_infinite] motion-reduce:!animate-none"
                                style={{ borderColor: "rgba(255, 0, 0, 0.3)", animationPlayState: stopped ? "paused" : "running" }}
                                aria-hidden="true"
                            />
                            <div
                                className="hidden sm:block absolute inset-[26%] rounded-full border-2 border-dotted sm:animate-[spin_60s_linear_infinite] motion-reduce:!animate-none"
                                style={{ borderColor: "rgba(255, 0, 0, 0.25)", animationPlayState: stopped ? "paused" : "running" }}
                                aria-hidden="true"
                            />

                            {/* Logo: clicking it (or any format chip) stops the orbit; clicking again restarts it. */}
                            <button
                                type="button"
                                onClick={() => setPaused((p) => !p)}
                                onMouseEnter={() => setHovered(true)}
                                onMouseLeave={() => setHovered(false)}
                                aria-pressed={paused}
                                aria-label={paused ? "Restart the ad format orbit" : "Stop the ad format orbit"}
                                className="relative block mx-auto w-35 h-35 rounded-full cursor-default sm:cursor-pointer sm:absolute sm:inset-0 sm:m-auto sm:w-[38%] sm:h-[38%] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-[#cc0000]"
                            >
                                <Image
                                    src="/images/techstack_logos/Youtube-logo-hero-image.png"
                                    alt="YouTube Marketing"
                                    fill
                                    sizes="(min-width: 640px) 200px, 140px"
                                    className="object-contain"
                                    priority
                                />
                            </button>

                            {/* Formats. From sm the whole ring turns clockwise (one turn per 60s, linear) and each
                                chip turns back at the same speed so its text stays upright. A click on the logo or a
                                chip toggles a sticky stop (the "Shorts Ads" chip is a link and opens its page instead),
                                and the ring also pauses while the pointer is on the logo or a chip; reduced-motion users
                                get no movement. Below sm: a 2x3 grid. */}
                            <ul className="mt-4 grid grid-cols-2 gap-2 sm:mt-0 sm:block sm:absolute sm:inset-0 sm:pointer-events-none sm:animate-[spin_60s_linear_infinite] motion-reduce:!animate-none"
                                style={{ animationPlayState: stopped ? "paused" : "running" }}
                            >
                                {formats.map(({ icon: Icon, name, pos, href }) => {
                                    const inner = (
                                        <>
                                            <span
                                                className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-200 group-hover:!bg-[#cc0000] group-hover:!text-white"
                                                style={{ backgroundColor: "rgba(255, 0, 0, 0.12)", color: "var(--accent-youtube-text)" }}
                                            >
                                                <Icon className="w-4 h-4" aria-hidden="true" />
                                            </span>
                                            <span className="text-[11px] min-[375px]:text-xs font-medium leading-tight" style={{ color: "var(--foreground)" }}>
                                                {name}
                                            </span>
                                        </>
                                    );
                                    const chipStyle = { backgroundColor: "var(--card-bg)", animationPlayState: stopped ? "paused" : "running" } as const;

                                    return (
                                        <li
                                            key={name}
                                            className={`flex sm:pointer-events-auto sm:absolute sm:w-28 sm:-translate-x-1/2 sm:-translate-y-1/2 ${pos}`}
                                        >
                                            {href ? (
                                                <Link
                                                    href={href}
                                                    onMouseEnter={() => setHovered(true)}
                                                    onMouseLeave={() => setHovered(false)}
                                                    className={`${chipClass} hover:underline`}
                                                    style={chipStyle}
                                                >
                                                    {inner}
                                                </Link>
                                            ) : (
                                                <button
                                                    type="button"
                                                    onClick={() => setPaused((p) => !p)}
                                                    onMouseEnter={() => setHovered(true)}
                                                    onMouseLeave={() => setHovered(false)}
                                                    aria-pressed={paused}
                                                    className={`${chipClass} cursor-default sm:cursor-pointer`}
                                                    style={chipStyle}
                                                >
                                                    {inner}
                                                </button>
                                            )}
                                        </li>
                                    );
                                })}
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
                                        className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl flex items-center justify-center text-white transition-colors duration-200 group-hover:!bg-[#a30000]"
                                        style={{ backgroundColor: YT_FILL }}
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
