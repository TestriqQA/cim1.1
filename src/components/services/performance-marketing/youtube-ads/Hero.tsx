"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight, BadgeCheck, PlayCircle, Video, Timer, Monitor, Info } from "lucide-react";

// Hero redesign (same layout as the approved Google Ads hero, 1 Dec 2026:
// "Campaign tiles"). Removed: min-h-screen, the pulsing play-button shape, the
// glow behind the logo box and the heading, the hover progress bar, and the two
// floating cards ("High ROI" was vague; "2B+ Users" had no place in the new
// layout). The "Supported Formats" box became the hero visual: icon tiles, shown
// on phones too (phones had no visual before). "Overlay" was dropped from it:
// YouTube stopped serving overlay ads in April 2023. The four left pills stay
// (keyword phrases matter for SEO); "Video Discovery" is now "In-Feed Video Ads",
// the name Google gave video discovery ads in 2021.
// Phones (user, 1 Dec 2026: hero pills and the right box looked wrong on small
// screens; then "try bento design for small screen for pill card"): below 640px the
// 4 pills are a bento grid (1st and 4th full width with the icon beside the text,
// 2nd and 3rd square-ish side by side with the icon on top); from 640px they are
// one-line pills in a wrapping row; the box has
// smaller padding and type, and its tiles are rows (icon left) in 1 column
// below 375px and 2 from 375px; the icon-above-label tiles return from 640px.
// Hero tiles (user, 1 Dec 2026, after trying a bento: "put it back in 3*3 and
// reduce the padding from left and right"): 3 across at every width (YouTube 3+2),
// with less side padding on phones so the labels fit at 320px.
export default function Hero() {
    // YouTube brand colors
    const youtubeRed = "#FF0000";

    const features = [
        "In-Stream Ads",
        "In-Feed Video Ads",
        "Bumper Ads",
        "Masthead Ads",
    ];

    // The hero's own "Supported Formats" list (minus the retired Overlay), with
    // the same icons as the matching Our Service cards.
    const formats = [
        { icon: PlayCircle, label: "Skippable" },
        { icon: Video, label: "Non-Skippable" },
        { icon: Timer, label: "Bumper" },
        { icon: Monitor, label: "Masthead" },
        { icon: Info, label: "Sponsored Cards" },
    ];

    return (
        <section
            className="relative pt-14 pb-16 transition-colors duration-300 overflow-hidden"
            style={{ backgroundColor: "var(--background)" }}
        >
            {/* Background grid, same as the Google Ads hero (user, 1 Dec 2026: "add that in all page hero section"), in this page's logo colour. */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `linear-gradient(${youtubeRed} 1px, transparent 1px), linear-gradient(90deg, ${youtubeRed} 1px, transparent 1px)`,
                        backgroundSize: "40px 40px",
                    }}
                />
            </div>

            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
                    {/* Left Content */}
                    <div className="space-y-8 text-center lg:text-left">
                        {/* Breadcrumbs */}
                        <nav className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 text-sm" style={{ color: "var(--secondary-text)" }}>
                            <Link href="/" className="hover:underline">Home</Link>
                            <ChevronRight className="w-4 h-4" />
                            <Link href="/services" className="hover:underline">Services</Link>
                            <ChevronRight className="w-4 h-4" />
                            <Link href="/services/performance-marketing" className="hover:underline">Performance Marketing</Link>
                            <ChevronRight className="w-4 h-4" />
                            <span style={{ color: "var(--accent-red-text)" }}>YouTube Ads</span>
                        </nav>

                        {/* Badge: BadgeCheck icon (user, 1 Dec 2026: "Yes, switch them"), as on the other paid pages. */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border shadow-sm"
                            style={{
                                backgroundColor: `${youtubeRed}10`,
                                borderColor: `${youtubeRed}30`,
                            }}
                        >
                            <BadgeCheck className="w-4 h-4" style={{ color: "var(--accent-red-text)" }} />
                            <span className="text-sm font-semibold" style={{ color: "var(--accent-red-text)" }}>
                                <Link href="/services/social-media-marketing-services/video-marketing-agency" className="hover:underline">Video Marketing Experts</Link>
                            </span>
                        </div>

                        {/* Title (text glow removed) */}
                        <h1 className="text-balance text-4xl md:text-5xl lg:text-6xl font-bold leading-tight" style={{ color: "var(--foreground)" }}>
                            Captivate with{" "}
                            <span
                                className="text-transparent bg-clip-text"
                                style={{
                                    backgroundImage: `linear-gradient(to right, ${youtubeRed}, #FF4444)`,
                                }}
                            >
                                YouTube Ads
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="text-lg md:text-xl max-w-xl mx-auto lg:mx-0" style={{ color: "var(--secondary-text)" }}>
                            Leverage the world&apos;s second-largest search engine to reach highly engaged audiences with compelling video content.
                        </p>

                        {/* Feature Pills (2×2 grid on phones) */}
                        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center lg:justify-start sm:gap-3">
                            {features.map((feature, idx) => (
                                <div
                                    key={idx}
                                    className={`flex gap-2 p-3 rounded-2xl border text-left ${idx === 0 || idx === 3 ? "col-span-2 flex-row items-center" : "flex-col items-start justify-center"} sm:inline-flex sm:flex-row sm:items-center sm:gap-2 sm:px-4 sm:py-2 sm:rounded-full sm:whitespace-nowrap`}
                                    style={{
                                        borderColor: "var(--border-color)",
                                        backgroundColor: "var(--card-bg)",
                                    }}
                                >
                                    <BadgeCheck aria-hidden="true" className="w-4 h-4 flex-shrink-0" style={{ color: "var(--accent-red-text)" }} />
                                    <span className="text-xs sm:text-sm font-medium leading-snug" style={{ color: "var(--foreground)" }}>
                                        {feature}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Buttons (no glow) */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-base md:text-lg text-white transition-all transform hover:scale-105 focus-visible:outline-none focus-visible:scale-105"
                                style={{
                                    // Darker reds (was #FF0000 to #cc0000, white text 4.0:1 at the start): white text 5.9:1 to 7.9:1.
                                    background: "linear-gradient(to right, #cc0000, #a50e0e)",
                                }}
                            >
                                Start Campaign
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Link>
                            <Link
                                href="#process"
                                className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 md:px-8 md:py-4 rounded-full font-semibold border transition-all hover:bg-accent"
                                style={{
                                    borderColor: "var(--border-color)",
                                    color: "var(--foreground)",
                                }}
                            >
                                How It Works
                            </Link>
                        </div>
                    </div>

                    {/* Right: Supported Formats, as five icon tiles in a centred 3 + 2
                        layout from 375px (6-column grid, each tile spans 2, the 4th
                        starts at column 2). Below 375 it is 2 across and the 5th tile
                        spans the row ("Non-Skippable" is about 80px at 12px and a
                        3-across tile has 58px for text at 320). */}
                    <div
                        className="w-full max-w-xl mx-auto lg:max-w-none px-3 py-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl"
                        style={{
                            backgroundColor: "var(--card-bg)",
                        }}
                    >
                        <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl sm:rounded-2xl bg-white flex items-center justify-center flex-shrink-0">
                                <Image
                                    src="/images/performance-marketing-logos/youtube-ads-logo.png"
                                    alt="YouTube Ads"
                                    width={32}
                                    height={32}
                                    className="w-7 h-7 md:w-8 md:h-8 object-contain"
                                />
                            </div>
                            <p className="text-base sm:text-lg md:text-xl font-bold text-left" style={{ color: "var(--foreground)" }}>
                                Supported Formats
                            </p>
                        </div>

                        <ul className="grid grid-cols-6 auto-rows-fr gap-1.5 sm:gap-3">
                            {formats.map((format, idx) => {
                                const Icon = format.icon;
                                const placement =
                                    idx === 3 ? "col-span-2 col-start-2" :
                                    "col-span-2";
                                return (
                                    <li key={format.label} className={placement}>
                                        <div
                                            className={`group h-full flex flex-col items-center justify-center gap-1.5 sm:gap-2 px-1 sm:px-1.5 py-3 sm:py-4 md:py-5 rounded-xl sm:rounded-2xl text-center transition-colors duration-300 motion-reduce:transition-none`}
                                            style={{ backgroundColor: "var(--background)" }}
                                        >
                                            <span
                                                className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[#c5221f] group-hover:!text-white"
                                                style={{ backgroundColor: `${youtubeRed}15`, color: "var(--accent-red-text)" }}
                                            >
                                                <Icon aria-hidden="true" className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                                            </span>
                                            <span className="text-[11px] min-[375px]:text-xs sm:text-sm font-semibold leading-tight" style={{ color: "var(--foreground)" }}>
                                                {format.label}
                                            </span>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
