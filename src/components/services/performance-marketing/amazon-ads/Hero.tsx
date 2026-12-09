"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight, BadgeCheck, ShoppingBag, Megaphone, Monitor, Video, Store, Headphones } from "lucide-react";

// Hero redesign (matches the approved Google Ads hero, 1 Dec 2026, layout A
// "Campaign tiles"). The big logo square, its glow, the bouncing box icon and
// the vague "Strong ROAS" / "High Intent" floating cards are gone; the
// "E-commerce Growth Partners" badge stays. The "Campaign Types" box became the
// hero visual: six icon tiles, shown on phones too (phones had no visual before).
// The four left pills stay (keyword phrases matter for SEO). No min-h-screen.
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
    // Amazon brand color
    const amazonOrange = "#FF9900";

    // 9 Dec 2026 (user: "Fix the Amazon Ads service page hero"): Amazon merged
    // Sponsored Display, Amazon DSP and Sponsored TV into "Display, Video and Audio"
    // (DVA+) and added Full-Funnel Campaigns (advertising.amazon.com). Short labels
    // keep the pills in 2 rows from 1024px ("...(formerly Amazon DSP)" made 3), and
    // the Oct 2026 Search Console data had no searches for "Amazon DSP".
    const features = [
        "Sponsored Products",
        "Sponsored Brands",
        "Display & Video Ads",
        "Full-Funnel Campaigns",
    ];

    // The old "Campaign Types" box's six items, with the same icons as their
    // Our Service cards (Audio Ads has no card, so it gets Headphones).
    const campaignTypes = [
        { icon: ShoppingBag, label: "Sponsored Products" },
        { icon: Megaphone, label: "Sponsored Brands" },
        { icon: Monitor, label: "Display Ads" }, // was "Sponsored Display" (renamed by Amazon, 2026)
        { icon: Video, label: "Video Ads" },
        { icon: Store, label: "Stores" },
        { icon: Headphones, label: "Audio Ads" },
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
                        backgroundImage: `linear-gradient(${amazonOrange} 1px, transparent 1px), linear-gradient(90deg, ${amazonOrange} 1px, transparent 1px)`,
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
                            <span style={{ color: "var(--accent-orange-text)" }}>Amazon Ads</span>
                        </nav>

                        {/* Badge: BadgeCheck icon (user, 1 Dec 2026: "Yes, switch them"), as on the other paid pages. */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border shadow-sm"
                            style={{
                                backgroundColor: `${amazonOrange}10`,
                                borderColor: `${amazonOrange}30`,
                            }}
                        >
                            <BadgeCheck className="w-4 h-4" style={{ color: "var(--accent-orange-text)" }} />
                            <span className="text-sm font-semibold" style={{ color: "var(--accent-orange-text)" }}>
                                <Link href="/services/seo-services/ecommerce-seo-services" className="hover:underline">E-commerce Growth Partners</Link>
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="text-balance text-4xl md:text-5xl lg:text-6xl font-bold leading-tight" style={{ color: "var(--foreground)" }}>
                            Dominate the{" "}
                            <span style={{ color: "var(--accent-orange-text)" }}>
                                Marketplace
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="text-lg md:text-xl max-w-xl mx-auto lg:mx-0" style={{ color: "var(--secondary-text)" }}>
                            Scale your sales on the world&apos;s largest e-commerce platform with data-driven advertising strategies.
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
                                    <BadgeCheck aria-hidden="true" className="w-4 h-4 flex-shrink-0" style={{ color: "var(--accent-orange-text)" }} />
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
                                    // Darker shades of the same two oranges (was #FF9900 -> #FF8800, white text 2.1:1 to 2.4:1): now 5.0:1 to 5.2:1.
                                    background: "linear-gradient(to bottom, #b45309, #c2410c)",
                                }}
                            >
                                Boost Sales Now
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Link>
                            <Link
                                href="#process"
                                className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 md:px-8 md:py-4 rounded-full font-semibold text-base md:text-lg border transition-all hover:bg-accent"
                                style={{
                                    borderColor: "var(--border-color)",
                                    color: "var(--foreground)",
                                }}
                            >
                                How We Work
                            </Link>
                        </div>
                    </div>

                    {/* Right: Campaign Types, as six icon tiles. 3 across from 375px;
                        below that 2 across ("Sponsored" is ~62px and a 3-across tile
                        has 58px for text at 320). */}
                    <div
                        className="w-full max-w-xl mx-auto lg:max-w-none px-3 py-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl"
                        style={{
                            backgroundColor: "var(--card-bg)",
                        }}
                    >
                        <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl sm:rounded-2xl bg-white flex items-center justify-center flex-shrink-0">
                                <Image
                                    src="/images/performance-marketing-logos/Amazon-ads-logo.svg"
                                    alt="Amazon Ads"
                                    width={32}
                                    height={32}
                                    className="w-7 h-7 md:w-8 md:h-8 object-contain"
                                />
                            </div>
                            <p className="text-base sm:text-lg md:text-xl font-bold text-left" style={{ color: "var(--foreground)" }}>
                                Campaign Types
                            </p>
                        </div>

                        <ul className="grid grid-cols-3 auto-rows-fr gap-1.5 sm:gap-3">
                            {campaignTypes.map((type) => {
                                const Icon = type.icon;
                                return (
                                    <li key={type.label}>
                                        <div
                                            className={`group h-full flex flex-col items-center justify-center gap-1.5 sm:gap-2 px-1 sm:px-1.5 py-3 sm:py-4 md:py-5 rounded-xl sm:rounded-2xl text-center transition-colors duration-300 motion-reduce:transition-none`}
                                            style={{ backgroundColor: "var(--background)" }}
                                        >
                                            <span
                                                className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[#c2410c] group-hover:!text-white"
                                                style={{ backgroundColor: `${amazonOrange}15`, color: "var(--accent-orange-text)" }}
                                            >
                                                <Icon aria-hidden="true" className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                                            </span>
                                            <span className="text-[11px] min-[375px]:text-xs sm:text-sm font-semibold leading-tight" style={{ color: "var(--foreground)" }}>
                                                {type.label}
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
