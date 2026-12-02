"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    ArrowRight,
    ChevronRight,
    Target,
    ShoppingBag,
    BadgeCheck,
    Pin,
    Video,
    GalleryHorizontal,
    Lightbulb,
    Images,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Pinterest red (#E60023) is used for tints only. Solid fills use the darker #c8001e (white 6.0:1), hover #a3001a (white 8.2:1).
const PIN_RED = "#E60023";
const PIN_FILL = "#c8001e";

const stats = [
    { value: "450M+", label: "Monthly Users" },
    { value: "97%", label: "Unbranded Searches" },
    { value: "Strong", label: "Higher ROAS" },
];

// The two floating cards of the old hero, kept as tiles. High Intent = Target (same icon as "Intent-Driven Strategy").
const highlights: { icon: LucideIcon; title: string; text: string }[] = [
    { icon: Target, title: "High Intent", text: "Ready to Buy" },
    { icon: ShoppingBag, title: "Shop-Ready", text: "Shoppable Pins" },
];

// The hero's "Pinterest Ad Formats We Master" list. Shopping Ads = ShoppingBag, as the Shop-Ready tile.
// pos: the chip's centre on the outer ring (radius 40% of the square), from sm up. All labels fit on one line.
const formats: { icon: LucideIcon; name: string; pos: string }[] = [
    { icon: Pin, name: "Standard Pins", pos: "sm:left-[50%] sm:top-[10%]" },
    { icon: Video, name: "Video Pins", pos: "sm:left-[84.6%] sm:top-[30%]" },
    { icon: ShoppingBag, name: "Shopping Ads", pos: "sm:left-[84.6%] sm:top-[70%]" },
    { icon: GalleryHorizontal, name: "Carousel Pins", pos: "sm:left-[50%] sm:top-[90%]" },
    { icon: Lightbulb, name: "Idea Pins", pos: "sm:left-[15.4%] sm:top-[70%]" },
    { icon: Images, name: "Collection Ads", pos: "sm:left-[15.4%] sm:top-[30%]" },
];

const PINTEREST_PATH =
    "M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z";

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
                        backgroundImage: `linear-gradient(${PIN_RED} 1px, transparent 1px), linear-gradient(90deg, ${PIN_RED} 1px, transparent 1px)`,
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
                            <span style={{ color: "var(--accent-pinterest-text)" }}>Pinterest Marketing</span>
                        </nav>

                        {/* Badge */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border"
                            style={{
                                background: "rgba(230, 0, 35, 0.1)",
                                borderColor: "rgba(230, 0, 35, 0.3)",
                            }}
                        >
                            <svg className="w-4 h-4" style={{ color: "var(--accent-pinterest-text)" }} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d={PINTEREST_PATH} />
                            </svg>
                            <Link href="/about" className="text-sm font-semibold hover:underline" style={{ color: "var(--accent-pinterest-text)" }}>
                                Pinterest Marketing Partner
                            </Link>
                        </div>

                        {/* Title */}
                        <h1
                            className="text-balance text-3xl sm:text-4xl md:text-5xl font-bold leading-tight"
                            style={{ color: "var(--foreground)" }}
                        >
                            Pinterest Marketing Services for{" "}
                            <span style={{ color: "var(--accent-pinterest-text)" }}>
                                <Link href="/services/web-design-development/branding-services" className="hover:underline">Brands</Link>
                            </span>
                        </h1>

                        <p className="text-base sm:text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0" style={{ color: "var(--secondary-text)" }}>
                            Drive traffic and sales with Pinterest&apos;s visual platform. Reach users who are actively planning
                            purchases and ready to discover your brand.
                        </p>

                        {/* Feature Pills: 2x2 on phones, a wrapping row from sm */}
                        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center lg:justify-start sm:gap-3">
                            {[
                                "Visual Discovery",
                                "Shopping Pins",
                                "Idea Pins",
                                "Pinterest Ads",
                            ].map((feature) => (
                                <div
                                    key={feature}
                                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-left sm:rounded-full sm:px-4"
                                    style={{ backgroundColor: "var(--card-bg)" }}
                                >
                                    <BadgeCheck className="w-4 h-4 shrink-0" style={{ color: "var(--accent-pinterest-text)" }} aria-hidden="true" />
                                    <span className="text-xs sm:text-sm font-medium" style={{ color: "var(--foreground)" }}>{feature}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
                            <Link
                                href="/contact"
                                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold text-white transition-all transform hover:scale-105 bg-[#c8001e] hover:bg-[#a3001a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#c8001e]"
                            >
                                Start Pinning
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

                        {/* Stats: bento cards, the longest value spans both columns on phones */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                            {stats.map((stat, idx) => (
                                <div
                                    key={stat.label}
                                    className={`rounded-2xl px-3 py-3 sm:px-4 sm:py-4 text-center lg:text-left ${idx === 2 ? "col-span-2 sm:col-span-1" : ""}`}
                                    style={{ backgroundColor: "var(--card-bg)" }}
                                >
                                    <p className="text-xl sm:text-2xl font-bold" style={{ color: "var(--accent-pinterest-text)" }}>{stat.value}</p>
                                    <p className="text-xs sm:text-sm" style={{ color: "var(--secondary-text)" }}>{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: orbit. The logo sits inside two rings with the 6 ad formats placed around the outer ring
                        (6 points, 60 degrees apart, radius 40%). Below sm the rings go: logo centred, the formats a 2x3 grid under it. */}
                    <div className="flex flex-col gap-4 sm:gap-6">
                        <p className="text-sm font-semibold text-center" style={{ color: "var(--accent-pinterest-text)" }}>
                            Pinterest Ad Formats We Master
                        </p>

                        <div className="relative mx-auto w-full sm:max-w-[28rem] sm:aspect-square">
                            {/* Rings: turn with the formats (same speed and pause). The inner one is dotted so its turning shows. */}
                            <div
                                className="hidden sm:block absolute inset-[10%] rounded-full border border-dashed sm:animate-[spin_60s_linear_infinite] motion-reduce:!animate-none"
                                style={{ borderColor: "rgba(230, 0, 35, 0.3)", animationPlayState: stopped ? "paused" : "running" }}
                                aria-hidden="true"
                            />
                            <div
                                className="hidden sm:block absolute inset-[26%] rounded-full border-2 border-dotted sm:animate-[spin_60s_linear_infinite] motion-reduce:!animate-none"
                                style={{ borderColor: "rgba(230, 0, 35, 0.25)", animationPlayState: stopped ? "paused" : "running" }}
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
                                className="relative block mx-auto w-35 h-35 rounded-full cursor-default sm:cursor-pointer sm:absolute sm:inset-0 sm:m-auto sm:w-[42.5%] sm:h-[42.5%] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-[#c8001e]"
                            >
                                <Image
                                    src="/images/techstack_logos/Pinterest-logo.png"
                                    alt="Pinterest Marketing"
                                    fill
                                    sizes="(min-width: 640px) 200px, 140px"
                                    className="object-contain"
                                    priority
                                />
                            </button>

                            {/* Formats. From sm the whole ring turns clockwise (one turn per 60s, linear) and each
                                chip turns back at the same speed so its text stays upright. A click on the logo or a
                                chip toggles a sticky stop, and the ring also pauses while the pointer is on the logo or a chip; reduced-motion users get no movement. Below sm: a 2x3 grid. */}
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
                                            className={`group flex w-full flex-col items-center justify-center gap-1.5 px-1 py-2.5 rounded-2xl text-center cursor-default sm:cursor-pointer sm:animate-[spin_60s_linear_infinite_reverse] motion-reduce:!animate-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8001e]`}
                                            style={{ backgroundColor: "var(--card-bg)", animationPlayState: stopped ? "paused" : "running" }}
                                        >
                                            <span
                                                className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-200 group-hover:!bg-[#c8001e] group-hover:!text-white"
                                                style={{ backgroundColor: "rgba(230, 0, 35, 0.12)", color: "var(--accent-pinterest-text)" }}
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
                                        className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl flex items-center justify-center text-white transition-colors duration-200 group-hover:!bg-[#a3001a]"
                                        style={{ backgroundColor: PIN_FILL }}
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
