"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    ArrowRight,
    ChevronRight,
    Linkedin,
    BadgeCheck,
    Magnet,
    Lightbulb,
    Newspaper,
    Mail,
    Type,
    SquareUser,
    Video,
    GalleryHorizontal,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

// LinkedIn blue (#0A66C2) is used for tints and solid fills: white on it is 5.7:1, hover #084e96 (8.3:1).
const LI_BLUE = "#0A66C2";
const LI_FILL = "#0a66c2";

const stats = [
    { value: "1.2B+", label: "Global Professional Reach" },
    // label was "Higher B2B Lead Quality" under the value "Higher" (read "Higher Higher ...")
    { value: "Higher", label: "B2B Lead Quality" },
    { value: "Strong", label: "ROI Growth (Tech/SaaS)" },
];

// The two floating cards of the old hero. Magnet = B2B leads (same icon as "LinkedIn Lead Generation
// Services"), Lightbulb = thought leadership (same icon as "B2B Content Marketing & Thought Leadership").
const highlights: { icon: LucideIcon; title: string; text: string }[] = [
    { icon: Magnet, title: "B2B Leads", text: "Decision Makers" },
    { icon: Lightbulb, title: "Thought Leadership", text: "Industry Authority" },
];

// The ad formats the old hero listed. Mail = InMail (same icon as "Personalized InMail & Message Ads").
// pos: the chip's centre on the outer ring (radius 40% of the square), from sm up.
// "Video Ads" keeps its link to the YouTube Ads page.
const formats: { icon: LucideIcon; name: string; pos: string; href?: string }[] = [
    { icon: Newspaper, name: "Sponsored Content", pos: "sm:left-[50%] sm:top-[10%]" },
    { icon: Mail, name: "InMail", pos: "sm:left-[84.6%] sm:top-[30%]" },
    { icon: Type, name: "Text Ads", pos: "sm:left-[84.6%] sm:top-[70%]" },
    { icon: SquareUser, name: "Dynamic Ads", pos: "sm:left-[50%] sm:top-[90%]" },
    { icon: Video, name: "Video Ads", pos: "sm:left-[15.4%] sm:top-[70%]", href: "/services/performance-marketing/youtube-ads" },
    { icon: GalleryHorizontal, name: "Carousel", pos: "sm:left-[15.4%] sm:top-[30%]" },
];

export default function Hero() {
    // paused: stopped by a click (sticky, a second click restarts). hovered: the pointer is on the logo or a chip.
    const [paused, setPaused] = useState(false);
    const [hovered, setHovered] = useState(false);
    const stopped = paused || hovered;

    const chipClass = "group flex w-full flex-col items-center justify-center gap-1.5 px-1 py-2.5 rounded-2xl text-center cursor-default sm:cursor-pointer sm:animate-[spin_60s_linear_infinite_reverse] motion-reduce:!animate-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a66c2]";
    const tileClass = "w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-200 group-hover:!bg-[#0a66c2] group-hover:!text-white";
    const tileStyle = { backgroundColor: "rgba(10, 102, 194, 0.12)", color: "var(--accent-linkedin-text)" };
    const nameClass = "text-[11px] min-[375px]:text-xs font-medium leading-tight";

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
                        backgroundImage: `linear-gradient(${LI_BLUE} 1px, transparent 1px), linear-gradient(90deg, ${LI_BLUE} 1px, transparent 1px)`,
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
                            <span style={{ color: "var(--accent-linkedin-text)" }}>LinkedIn Marketing</span>
                        </nav>

                        {/* Badge */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border"
                            style={{
                                background: "rgba(10, 102, 194, 0.1)",
                                borderColor: "rgba(10, 102, 194, 0.3)",
                            }}
                        >
                            <Linkedin className="w-4 h-4" style={{ color: "var(--accent-linkedin-text)" }} />
                            <span className="text-sm font-semibold" style={{ color: "var(--accent-linkedin-text)" }}>
                                LinkedIn Marketing Partner
                            </span>
                        </div>

                        {/* Title */}
                        <h1
                            className="text-balance text-3xl sm:text-4xl md:text-5xl font-bold leading-tight"
                            style={{ color: "var(--foreground)" }}
                        >
                            LinkedIn Marketing Services for{" "}
                            <span style={{ color: "var(--accent-linkedin-text)" }}>
                                <Link href="/services/performance-marketing" className="hover:underline">B2B Growth</Link>
                            </span>
                        </h1>

                        <p className="text-base sm:text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0" style={{ color: "var(--secondary-text)" }}>
                            Reach 1.2B+ professionals with elite, data-driven LinkedIn marketing strategies. At Cinute InfoMedia, we don&apos;t just &quot;run ads&quot; but we build high-conversion B2B engines that generate qualified leads, establish industry authority, and drive measurable revenue in the 2026 AI-search era.
                        </p>

                        {/* Feature Pills: 2x2 on phones, a wrapping row from sm */}
                        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center lg:justify-start sm:gap-3">
                            {[
                                "Lead Generation",
                                "Sponsored Content",
                                "InMail Campaigns",
                                "Account-Based Marketing",
                            ].map((feature) => (
                                <div
                                    key={feature}
                                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-left sm:rounded-full sm:px-4"
                                    style={{ backgroundColor: "var(--card-bg)" }}
                                >
                                    <BadgeCheck className="w-4 h-4 shrink-0" style={{ color: "var(--accent-linkedin-text)" }} aria-hidden="true" />
                                    <span className="text-xs sm:text-sm font-medium" style={{ color: "var(--foreground)" }}>{feature}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
                            <Link
                                href="/contact"
                                className="w-full sm:w-auto sm:whitespace-nowrap text-sm min-[400px]:text-base inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold text-white transition-all transform hover:scale-105 bg-[#0a66c2] hover:bg-[#084e96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0a66c2]"
                            >
                                Book Free Strategy Audit
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Link>

                            <Link
                                href="#process"
                                className="w-full sm:w-auto sm:whitespace-nowrap text-sm min-[400px]:text-base inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold border transition-all hover:bg-accent"
                                style={{
                                    borderColor: "var(--border-color)",
                                    color: "var(--foreground)",
                                    backgroundColor: "var(--card-bg)",
                                }}
                            >
                                Explore Our Process
                            </Link>
                        </div>

                        {/* Stats: bento cards, the long one spans both columns on phones */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                            {stats.map((stat, idx) => (
                                <div
                                    key={stat.label}
                                    className={`rounded-2xl px-3 py-3 sm:px-4 sm:py-4 text-center lg:text-left ${idx === 2 ? "col-span-2 sm:col-span-1" : ""}`}
                                    style={{ backgroundColor: "var(--card-bg)" }}
                                >
                                    <p className="text-xl sm:text-2xl font-bold" style={{ color: "var(--accent-linkedin-text)" }}>{stat.value}</p>
                                    <p className="text-xs sm:text-sm" style={{ color: "var(--secondary-text)" }}>{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: orbit. The logo sits inside two rings with the 6 ad formats placed around the outer ring
                        (6 points, 60 degrees apart, radius 40%). Below sm the rings go: logo centred, the formats a 2x3 grid under it. */}
                    <div className="flex flex-col gap-4 sm:gap-6">
                        <p className="text-sm font-semibold text-center" style={{ color: "var(--accent-linkedin-text)" }}>
                            LinkedIn Ad Formats We Manage
                        </p>

                        <div className="relative mx-auto w-full sm:max-w-[28rem] sm:aspect-square">
                            {/* Rings: turn with the formats (same speed and pause). The inner one is dotted so its turning shows. */}
                            <div
                                className="hidden sm:block absolute inset-[10%] rounded-full border border-dashed sm:animate-[spin_60s_linear_infinite] motion-reduce:!animate-none"
                                style={{ borderColor: "rgba(10, 102, 194, 0.3)", animationPlayState: stopped ? "paused" : "running" }}
                                aria-hidden="true"
                            />
                            <div
                                className="hidden sm:block absolute inset-[26%] rounded-full border-2 border-dotted sm:animate-[spin_60s_linear_infinite] motion-reduce:!animate-none"
                                style={{ borderColor: "rgba(10, 102, 194, 0.25)", animationPlayState: stopped ? "paused" : "running" }}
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
                                className="relative block mx-auto w-35 h-35 rounded-full cursor-default sm:cursor-pointer sm:absolute sm:inset-0 sm:m-auto sm:w-[29%] sm:h-[29%] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-[#0a66c2]"
                            >
                                <Image
                                    src="/images/techstack_logos/linkedin-logo-hero-image.avif"
                                    alt="LinkedIn Marketing"
                                    fill
                                    sizes="(min-width: 640px) 200px, 140px"
                                    className="object-contain"
                                    priority
                                />
                            </button>

                            {/* Formats. From sm the whole ring turns clockwise (one turn per 60s, linear) and each
                                chip turns back at the same speed so its text stays upright. A click on the logo or a
                                chip toggles a sticky stop, and the ring also pauses while the pointer is on the logo or a chip;
                                reduced-motion users get no movement. Below sm: a 2x3 grid.
                                "Video Ads" keeps its page link on the name, so its icon tile is the pause button. */}
                            <ul className="mt-4 grid grid-cols-2 gap-2 sm:mt-0 sm:block sm:absolute sm:inset-0 sm:pointer-events-none sm:animate-[spin_60s_linear_infinite] motion-reduce:!animate-none"
                                style={{ animationPlayState: stopped ? "paused" : "running" }}
                            >
                                {formats.map(({ icon: Icon, name, pos, href }) => (
                                    <li
                                        key={name}
                                        className={`flex sm:pointer-events-auto sm:absolute sm:w-28 sm:-translate-x-1/2 sm:-translate-y-1/2 ${pos}`}
                                    >
                                        {href ? (
                                            <div
                                                onMouseEnter={() => setHovered(true)}
                                                onMouseLeave={() => setHovered(false)}
                                                className={chipClass}
                                                style={{ backgroundColor: "var(--card-bg)", animationPlayState: stopped ? "paused" : "running" }}
                                            >
                                                <button
                                                    type="button"
                                                    onClick={() => setPaused((p) => !p)}
                                                    aria-pressed={paused}
                                                    aria-label={paused ? "Restart the ad format orbit" : "Stop the ad format orbit"}
                                                    className={`${tileClass} cursor-default sm:cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a66c2]`}
                                                    style={tileStyle}
                                                >
                                                    <Icon className="w-4 h-4" aria-hidden="true" />
                                                </button>
                                                <Link href={href} className={`${nameClass} hover:underline`} style={{ color: "var(--foreground)" }}>
                                                    {name}
                                                </Link>
                                            </div>
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() => setPaused((p) => !p)}
                                                onMouseEnter={() => setHovered(true)}
                                                onMouseLeave={() => setHovered(false)}
                                                aria-pressed={paused}
                                                className={chipClass}
                                                style={{ backgroundColor: "var(--card-bg)", animationPlayState: stopped ? "paused" : "running" }}
                                            >
                                                <span className={tileClass} style={tileStyle}>
                                                    <Icon className="w-4 h-4" aria-hidden="true" />
                                                </span>
                                                <span className={nameClass} style={{ color: "var(--foreground)" }}>
                                                    {name}
                                                </span>
                                            </button>
                                        )}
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
                                        className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl flex items-center justify-center text-white transition-colors duration-200 group-hover:!bg-[#084e96]"
                                        style={{ backgroundColor: LI_FILL }}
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
