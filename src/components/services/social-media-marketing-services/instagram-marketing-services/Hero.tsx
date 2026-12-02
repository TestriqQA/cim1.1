"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    ArrowRight,
    ChevronRight,
    Heart,
    Film,
    Instagram,
    BadgeCheck,
    ImageIcon,
    GalleryVerticalEnd,
    Radio,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Instagram magenta (#E1306C) is used for tints only: white on it is 4.3:1.
// Solid fills use the darker #c2185b (white 5.9:1), hover #9c1449 (white 8.1:1).
const IG_PINK = "#E1306C";
const IG_FILL = "#c2185b";

const stats = [
    { value: "2B+", label: "Monthly Users" },
    { value: "High", label: "Product Discovery" },
    { value: "Strong", label: "Higher Engagement" },
];

// The two floating cards of the old hero, kept word for word.
const highlights: { icon: LucideIcon; title: string; text: string }[] = [
    { icon: Heart, title: "High Engagement", text: "Visual Content" },
    { icon: Film, title: "Reels & Stories", text: "Short-Form Content" },
];

// "Content Formats We Optimize". IGTV and Guides were removed: Instagram retired IGTV in 2022 (folded into
// video / Reels) and discontinued Guides in 2024. Reels = Film, same icon as the Reels service.
// pos: the chip's centre on the outer ring (radius 40% of the square, 4 points 90 degrees apart), from sm up.
const formats: { icon: LucideIcon; name: string; pos: string }[] = [
    { icon: ImageIcon, name: "Feed Posts", pos: "sm:left-[50%] sm:top-[10%]" },
    { icon: GalleryVerticalEnd, name: "Stories", pos: "sm:left-[90%] sm:top-[50%]" },
    { icon: Film, name: "Reels", pos: "sm:left-[50%] sm:top-[90%]" },
    { icon: Radio, name: "Live", pos: "sm:left-[10%] sm:top-[50%]" },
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
                        backgroundImage: `linear-gradient(${IG_PINK} 1px, transparent 1px), linear-gradient(90deg, ${IG_PINK} 1px, transparent 1px)`,
                        backgroundSize: "40px 40px",
                    }}
                />
            </div>

            <div className="mx-auto px-4 sm:px-6 md:px-12 xl:px-20 relative z-10">
                {/* 60/40 split from lg (text-heavy hero, as on Branding/Travel) so the main button stays above the fold at 1280x900 */}
                <div className="grid lg:grid-cols-[3fr_2fr] gap-10 md:gap-12 lg:gap-16 items-center">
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
                            <span style={{ color: "var(--accent-instagram-text)" }}>Instagram Marketing</span>
                        </nav>

                        {/* Badge */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border"
                            style={{
                                background: "rgba(225, 48, 108, 0.1)",
                                borderColor: "rgba(225, 48, 108, 0.3)",
                            }}
                        >
                            <Instagram className="w-4 h-4" style={{ color: "var(--accent-instagram-text)" }} />
                            <span className="text-sm font-semibold" style={{ color: "var(--accent-instagram-text)" }}>
                                Instagram Partner
                            </span>
                        </div>

                        {/* Title */}
                        <h1
                            className="text-balance text-3xl sm:text-4xl md:text-5xl lg:text-[44px] font-bold leading-tight"
                            style={{ color: "var(--foreground)" }}
                        >
                            Global Instagram Marketing Agency:{" "}
                            <span style={{ color: "var(--accent-instagram-text)" }}>
                                Scale Your Brand with 2026 Trend-First Strategies
                            </span>
                        </h1>

                        <p className="text-base sm:text-lg md:text-xl lg:text-lg leading-relaxed lg:leading-normal max-w-xl mx-auto lg:mx-0" style={{ color: "var(--secondary-text)" }}>
                            Dominate the world&apos;s most visual stage. With over 2 billion monthly active users, Instagram is no longer just a photo-sharing app - it&apos;s a global marketplace. As an expert <Link href="/services/social-media-marketing-services" className="text-[var(--accent-instagram-text)] hover:underline underline underline-offset-2">Instagram Marketing Company</Link>, we help brands transition from &quot;just posting&quot; to high-impact ROI systems. Our data-driven Instagram Marketing Services leverage the latest 2026 algorithm updates to ensure your content doesn&apos;t just look good - it converts.
                        </p>

                        {/* Feature Pills: 2x2 on phones, a wrapping row from sm */}
                        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center lg:grid lg:grid-cols-2 lg:gap-2">
                            {[
                                // was "95% Success Rate for ..." (unverified number)
                                <span key="ecommerce">Proven Success for <Link href="/services/web-design-development/ecommerce-development-company" className="underline underline-offset-2 hover:text-[var(--accent-instagram-text)] transition-colors">High-Growth E-commerce Brands</Link></span>,
                                // was "300% Average Increases in ..." (unverified number)
                                "Proven Increases in Organic Reach & Engagement",
                                "Deep Combined Digital Marketing & Creative Expertise",
                                "Direct-to-Consumer (D2C) & B2B Strategic Specialists",
                            ].map((feature, idx) => (
                                <div
                                    key={idx}
                                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-left sm:rounded-full sm:px-4"
                                    style={{ backgroundColor: "var(--card-bg)" }}
                                >
                                    <BadgeCheck className="w-4 h-4 shrink-0" style={{ color: "var(--accent-instagram-text)" }} aria-hidden="true" />
                                    <span className="text-xs sm:text-sm font-medium" style={{ color: "var(--foreground)" }}>{feature}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
                            <Link
                                href="/contact"
                                className="w-full sm:w-auto sm:whitespace-nowrap text-sm min-[400px]:text-base inline-flex items-center justify-center text-center px-4 py-3 sm:px-8 lg:px-6 sm:py-4 rounded-full font-semibold text-white transition-all transform hover:scale-105 bg-[#c2185b] hover:bg-[#9c1449] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#c2185b]"
                            >
                                Book Your Free Instagram Audit Today
                                <ArrowRight className="w-5 h-5 ml-2 shrink-0" />
                            </Link>

                            <Link
                                href="#process"
                                className="w-full sm:w-auto sm:whitespace-nowrap text-sm min-[400px]:text-base inline-flex items-center justify-center px-6 py-3 sm:px-8 lg:px-6 sm:py-4 rounded-full font-semibold border transition-all hover:bg-accent"
                                style={{
                                    borderColor: "var(--border-color)",
                                    color: "var(--foreground)",
                                    backgroundColor: "var(--card-bg)",
                                }}
                            >
                                Explore Our Process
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
                                    <p className="text-xl sm:text-2xl font-bold" style={{ color: "var(--accent-instagram-text)" }}>{stat.value}</p>
                                    <p className="text-xs sm:text-sm" style={{ color: "var(--secondary-text)" }}>{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: orbit. The logo sits inside two rings with the 4 content formats placed around the outer ring
                        (4 points, 90 degrees apart, radius 40%). Below sm the rings go: logo centred, the formats a 2x2 grid under it. */}
                    <div className="flex flex-col gap-4 sm:gap-6">
                        <p className="text-sm font-semibold text-center" style={{ color: "var(--accent-instagram-text)" }}>
                            Content Formats We Optimize
                        </p>

                        <div className="relative mx-auto w-full sm:max-w-[28rem] sm:aspect-square">
                            {/* Rings: turn with the formats (same speed and pause). The inner one is dotted so its turning shows. */}
                            <div
                                className="hidden sm:block absolute inset-[10%] rounded-full border border-dashed sm:animate-[spin_60s_linear_infinite] motion-reduce:!animate-none"
                                style={{ borderColor: "rgba(225, 48, 108, 0.3)", animationPlayState: stopped ? "paused" : "running" }}
                                aria-hidden="true"
                            />
                            <div
                                className="hidden sm:block absolute inset-[26%] rounded-full border-2 border-dotted sm:animate-[spin_60s_linear_infinite] motion-reduce:!animate-none"
                                style={{ borderColor: "rgba(225, 48, 108, 0.25)", animationPlayState: stopped ? "paused" : "running" }}
                                aria-hidden="true"
                            />

                            {/* Logo: clicking it (or any format card) stops the orbit; clicking again restarts it. */}
                            <button
                                type="button"
                                onClick={() => setPaused((p) => !p)}
                                onMouseEnter={() => setHovered(true)}
                                onMouseLeave={() => setHovered(false)}
                                aria-pressed={paused}
                                aria-label={paused ? "Restart the content format orbit" : "Stop the content format orbit"}
                                className="relative block mx-auto w-35 h-35 rounded-full cursor-default sm:cursor-pointer sm:absolute sm:inset-0 sm:m-auto sm:w-[34%] sm:h-[34%] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-[#c2185b]"
                            >
                                <Image
                                    src="/images/techstack_logos/Instagram-logo-hero-image.png"
                                    alt="Instagram Marketing"
                                    fill
                                    sizes="(min-width: 640px) 200px, 140px"
                                    className="object-contain"
                                    priority
                                />
                            </button>

                            {/* Formats. From sm the whole ring turns clockwise (one turn per 60s, linear) and each
                                card turns back at the same speed so its text stays upright. A click on the logo or a
                                card toggles a sticky stop, and the ring also pauses while the pointer is on the logo or a card; reduced-motion users get no movement. Below sm: a 2x2 grid. */}
                            <ul className={`mt-4 grid grid-cols-2 gap-2 sm:mt-0 sm:block sm:absolute sm:inset-0 sm:pointer-events-none sm:animate-[spin_60s_linear_infinite] motion-reduce:!animate-none`}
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
                                            className={`group flex w-full flex-col items-center justify-center gap-1.5 px-1 py-2.5 rounded-2xl text-center cursor-default sm:cursor-pointer sm:animate-[spin_60s_linear_infinite_reverse] motion-reduce:!animate-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c2185b]`}
                                            style={{ backgroundColor: "var(--card-bg)", animationPlayState: stopped ? "paused" : "running" }}
                                        >
                                            <span
                                                className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-200 group-hover:!bg-[#c2185b] group-hover:!text-white"
                                                style={{ backgroundColor: "rgba(225, 48, 108, 0.12)", color: "var(--accent-instagram-text)" }}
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
                                        className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl flex items-center justify-center text-white transition-colors duration-200 group-hover:!bg-[#9c1449]"
                                        style={{ backgroundColor: IG_FILL }}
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
