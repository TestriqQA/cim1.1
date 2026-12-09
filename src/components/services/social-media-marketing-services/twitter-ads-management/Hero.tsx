"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    ArrowRight,
    ChevronRight,
    BadgeCheck,
    Share2,
    Hash,
    Megaphone,
    UserPlus,
    Flame,
    Volume2,
    Radio,
    Video,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Same layout as the approved Facebook Marketing hero. Colours: X's logo is black and white, so the page
// accent is the theme text colour (black on light, near-white on dark), as on the approved X Ads page.
// Tints are var(--foreground) mixed at 8% / 22%; solid fills are var(--foreground) with var(--background) text
// (21:1 light, 17:1 dark), hover = 85% foreground.
const TINT = "color-mix(in srgb, var(--foreground) 8%, transparent)";
const RING = "color-mix(in srgb, var(--foreground) 22%, transparent)";

// "20%+ CTR Lifts" -> "Measurable CTR Lifts" (unverified number; "measurable CTR lift" is the FAQ's own wording).
// Listed last so the longest value can span both columns on phones.
const stats = [
    { value: "Strong", label: "Average ROI" },
    { value: "High", label: "Targeting Precision" },
    { value: "Measurable", label: "CTR Lifts" },
];

// The old floating cards, same words.
const highlights: { icon: LucideIcon; title: string; text: string }[] = [
    { icon: Share2, title: "Viral Reach", text: "Instant Impact" },
    { icon: Hash, title: "Trending", text: "Top Topics" },
];

// The hero's own "X Ad Formats We Master" list. pos: the chip's centre on the outer ring (radius 40%), from sm up.
// "Twitter Live" -> "X Live" (the product's current name).
const formats: { icon: LucideIcon; name: string; pos: string }[] = [
    { icon: Megaphone, name: "Promoted Ads", pos: "sm:left-[50%] sm:top-[10%]" },
    { icon: UserPlus, name: "Follower Ads", pos: "sm:left-[84.6%] sm:top-[30%]" },
    { icon: Flame, name: "Trend Takeover", pos: "sm:left-[84.6%] sm:top-[70%]" },
    { icon: Volume2, name: "Amplify", pos: "sm:left-[50%] sm:top-[90%]" },
    { icon: Radio, name: "X Live", pos: "sm:left-[15.4%] sm:top-[70%]" },
    { icon: Video, name: "Video Ads", pos: "sm:left-[15.4%] sm:top-[30%]" },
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
                        backgroundImage: "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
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
                            <span style={{ color: "var(--foreground)" }}>X (Twitter) Marketing</span>
                        </nav>

                        {/* Badge */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border"
                            style={{ backgroundColor: TINT, borderColor: RING }}
                        >
                            <svg className="w-4 h-4" style={{ color: "var(--foreground)" }} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                            </svg>
                            <Link href="/about" className="text-sm font-semibold hover:underline" style={{ color: "var(--foreground)" }}>
                                X Advertising Partner
                            </Link>
                        </div>

                        {/* Title */}
                        <h1
                            className="text-balance text-3xl sm:text-4xl md:text-5xl font-bold leading-tight"
                            style={{ color: "var(--foreground)" }}
                        >
                            X (Twitter) Ads Management Services
                        </h1>

                        <p className="text-base sm:text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0" style={{ color: "var(--secondary-text)" }}>
                            Drive real-time engagement and build 100% brand authority with strategic X (Twitter) campaigns.
                            From viral trend hijacking to high-conversion <Link href="/services/performance-marketing/x-ads" className="text-[var(--foreground)] hover:underline underline underline-offset-2">Twitter ads management</Link>, we amplify your voice in the global town square.
                        </p>

                        {/* Feature Pills: 2x2 on phones, a wrapping row from sm */}
                        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center lg:justify-start sm:gap-3">
                            {[
                                "Real-Time Trends",
                                "Impactful Threads",
                                "Spaces Hosting",
                                "Targeted X Ads",
                            ].map((feature) => (
                                <div
                                    key={feature}
                                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-left sm:rounded-full sm:px-4"
                                    style={{ backgroundColor: "var(--card-bg)" }}
                                >
                                    <BadgeCheck className="w-4 h-4 shrink-0" style={{ color: "var(--foreground)" }} aria-hidden="true" />
                                    <span className="text-xs sm:text-sm font-medium" style={{ color: "var(--foreground)" }}>{feature}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
                            <Link
                                href="/contact"
                                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold transition-colors bg-[var(--foreground)] text-[var(--background)] hover:bg-[color-mix(in_srgb,var(--foreground)_85%,var(--background))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--foreground)]"
                            >
                                Start Trending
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
                                    <p className="text-xl sm:text-2xl font-bold" style={{ color: "var(--foreground)" }}>{stat.value}</p>
                                    <p className="text-xs sm:text-sm" style={{ color: "var(--secondary-text)" }}>{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: orbit. The logo sits inside two rings with the 6 ad formats placed around the outer ring
                        (6 points, 60 degrees apart, radius 40%). Below sm the rings go: logo centred, the formats a 2x3 grid under it. */}
                    <div className="flex flex-col gap-4 sm:gap-6">
                        <p className="text-sm font-semibold text-center" style={{ color: "var(--foreground)" }}>
                            X Ad Formats We Master
                        </p>

                        <div className="relative mx-auto w-full sm:max-w-[28rem] sm:aspect-square">
                            {/* Rings: turn with the formats (same speed and pause). The inner one is dotted so its turning shows. */}
                            <div
                                className="hidden sm:block absolute inset-[10%] rounded-full border border-dashed sm:animate-[spin_60s_linear_infinite] motion-reduce:!animate-none"
                                style={{ borderColor: "color-mix(in srgb, var(--foreground) 30%, transparent)", animationPlayState: stopped ? "paused" : "running" }}
                                aria-hidden="true"
                            />
                            <div
                                className="hidden sm:block absolute inset-[26%] rounded-full border-2 border-dotted sm:animate-[spin_60s_linear_infinite] motion-reduce:!animate-none"
                                style={{ borderColor: "color-mix(in srgb, var(--foreground) 25%, transparent)", animationPlayState: stopped ? "paused" : "running" }}
                                aria-hidden="true"
                            />

                            {/* Logo: clicking it (or any format card) stops the orbit; clicking again restarts it.
                                The logo file is a black disc with a white X on a transparent ground: on the dark theme
                                (#0a0a0a) the disc's edge vanishes, so it sits on a white circle (a thin white rim on both themes). */}
                            <button
                                type="button"
                                onClick={() => setPaused((p) => !p)}
                                onMouseEnter={() => setHovered(true)}
                                onMouseLeave={() => setHovered(false)}
                                aria-pressed={paused}
                                aria-label={paused ? "Restart the ad format orbit" : "Stop the ad format orbit"}
                                className="relative block mx-auto w-35 h-35 rounded-full bg-white p-1.5 cursor-default sm:cursor-pointer sm:absolute sm:inset-0 sm:m-auto sm:w-[42.5%] sm:h-[42.5%] sm:p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-[var(--foreground)]"
                            >
                                <span className="relative block w-full h-full">
                                    <Image
                                        src="/images/techstack_logos/X-logo-hero-image.png"
                                        alt="X Marketing"
                                        fill
                                        sizes="(min-width: 640px) 200px, 140px"
                                        className="object-contain"
                                        priority
                                    />
                                </span>
                            </button>

                            {/* Formats. From sm the whole ring turns clockwise (one turn per 60s, linear) and each
                                card turns back at the same speed so its text stays upright. A click on the logo or a
                                card toggles a sticky stop, and the ring also pauses while the pointer is on the logo or a card; reduced-motion users get no movement. Below sm: a 2x3 grid. */}
                            <ul className="mt-4 grid grid-cols-2 gap-2 sm:mt-0 sm:block sm:absolute sm:inset-0 sm:pointer-events-none sm:animate-[spin_60s_linear_infinite] motion-reduce:!animate-none"
                                style={{ animationPlayState: stopped ? "paused" : "running" }}
                            >
                                {formats.map(({ icon: Icon, name, pos }) => (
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
                                            className="group flex w-full flex-col items-center justify-center gap-1.5 px-1 py-2.5 rounded-2xl text-center cursor-default sm:cursor-pointer sm:animate-[spin_60s_linear_infinite_reverse] motion-reduce:!animate-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foreground)]"
                                            style={{ backgroundColor: "var(--card-bg)", animationPlayState: stopped ? "paused" : "running" }}
                                        >
                                            <span
                                                className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-200 group-hover:!bg-[var(--foreground)] group-hover:!text-[var(--background)]"
                                                style={{ backgroundColor: TINT, color: "var(--foreground)" }}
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
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl flex items-center justify-center transition-colors duration-200 bg-[var(--foreground)] text-[var(--background)] group-hover:bg-[color-mix(in_srgb,var(--foreground)_85%,var(--background))]">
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
