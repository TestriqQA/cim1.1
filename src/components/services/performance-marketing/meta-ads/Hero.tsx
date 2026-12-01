"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight, BadgeCheck, Facebook, Instagram, MessageCircle, MessagesSquare, Globe, AtSign } from "lucide-react";

// Hero redesign, ported from the approved Google Ads hero (1 Dec 2026): no
// min-h-screen; the pulsing/bouncing circles, the big logo square with its glow
// and spinning rings, and the two floating cards ("3B+ Users", "Strong ROAS")
// are gone. The "Platforms We Manage" box became the hero visual: six icon
// tiles, shown on phones too (phones had no visual before). The four left pills
// stay (their keyword phrases and links matter for SEO).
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
    // Meta brand colors
    const metaBlue = "#1877f2";
    const metaPurple = "#8b5cf6";

    const features = [
        <Link key="facebook" href="/services/social-media-marketing-services/facebook-marketing-services" className="hover:text-[var(--accent-meta-text)] transition-colors">Facebook Ads</Link>,
        <Link key="instagram" href="/services/social-media-marketing-services/instagram-marketing-services" className="hover:text-[var(--accent-pink-text)] transition-colors">Instagram Ads</Link>,
        "Messenger Ads",
        "Audience Network",
    ];

    // The page's own six platforms, with the old box's links unchanged. Icons
    // match the Our Service cards for the same platform.
    const platforms = [
        { icon: Facebook, label: "Facebook", href: "/services/social-media-marketing-services/facebook-marketing-services" },
        { icon: Instagram, label: "Instagram", href: "/services/social-media-marketing-services/instagram-marketing-services" },
        { icon: MessageCircle, label: "Messenger" },
        { icon: MessagesSquare, label: "WhatsApp" },
        { icon: Globe, label: "Audience Network" },
        { icon: AtSign, label: "Threads" },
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
                        backgroundImage: `linear-gradient(${metaBlue} 1px, transparent 1px), linear-gradient(90deg, ${metaBlue} 1px, transparent 1px)`,
                        backgroundSize: "40px 40px",
                    }}
                />
            </div>

            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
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
                            <span style={{ color: "var(--accent-meta-text)" }}>Meta Ads</span>
                        </nav>

                        {/* Badge */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border shadow-sm"
                            style={{
                                backgroundColor: `${metaBlue}10`,
                                borderColor: `${metaBlue}30`,
                            }}
                        >
                            <BadgeCheck className="w-4 h-4" style={{ color: "var(--accent-meta-text)" }} />
                            <span className="text-sm font-semibold" style={{ color: "var(--accent-meta-text)" }}>
                                Meta Business Partner
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="text-balance text-4xl md:text-5xl lg:text-6xl font-bold leading-tight" style={{ color: "var(--foreground)" }}>
                            Reach 3 Billion Users with{" "}
                            <span
                                className="bg-clip-text text-transparent"
                                style={{
                                    backgroundImage: `linear-gradient(135deg, ${metaBlue}, ${metaPurple})`,
                                }}
                            >
                                Meta Ads
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="text-lg md:text-xl max-w-xl mx-auto lg:mx-0" style={{ color: "var(--secondary-text)" }}>
                            Leverage Facebook, Instagram, and Messenger to connect with your ideal customers. Our data-driven strategies deliver exceptional ROAS.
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
                                    <BadgeCheck aria-hidden="true" className="w-4 h-4 flex-shrink-0" style={{ color: "var(--accent-meta-text)" }} />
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
                                    // Darker shades of the same blue and purple: white text 5.8:1 to 5.7:1, was 4.2:1 at both ends.
                                    background: "linear-gradient(135deg, #1462cc, #7c3aed)",
                                }}
                            >
                                Get Free Audit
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
                                Our Process
                            </Link>
                        </div>
                    </div>

                    {/* Right: Platforms We Manage, as six icon tiles. 3 across from
                        375px, 2 across below ("Audience Network" wraps to two lines). */}
                    <div
                        className="w-full max-w-xl mx-auto lg:max-w-none px-3 py-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl"
                        style={{
                            backgroundColor: "var(--card-bg)",
                        }}
                    >
                        <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl sm:rounded-2xl bg-white flex items-center justify-center flex-shrink-0">
                                <Image
                                    src="/images/performance-marketing-logos/meta-ads-logo.png"
                                    alt="Meta Ads"
                                    width={32}
                                    height={32}
                                    className="w-7 h-7 md:w-8 md:h-8 object-contain"
                                />
                            </div>
                            <p className="text-base sm:text-lg md:text-xl font-bold text-left" style={{ color: "var(--foreground)" }}>
                                Platforms We Manage
                            </p>
                        </div>

                        <ul className="grid grid-cols-3 auto-rows-fr gap-1.5 sm:gap-3">
                            {platforms.map((platform) => {
                                const Icon = platform.icon;
                                const inner = (
                                    <>
                                        <span
                                            className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[#1462cc] group-hover:!text-white"
                                            style={{ backgroundColor: `${metaBlue}15`, color: "var(--accent-meta-text)" }}
                                        >
                                            <Icon aria-hidden="true" className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                                        </span>
                                        <span className="text-[11px] min-[375px]:text-xs sm:text-sm font-semibold leading-tight" style={{ color: "var(--foreground)" }}>
                                            {platform.label}
                                        </span>
                                    </>
                                );
                                const tileClass =
                                    `group h-full flex flex-col items-center justify-center gap-1.5 sm:gap-2 px-1 sm:px-1.5 py-3 sm:py-4 md:py-5 rounded-xl sm:rounded-2xl text-center transition-colors duration-300 motion-reduce:transition-none`;
                                return (
                                    <li key={platform.label}>
                                        {platform.href ? (
                                            <Link href={platform.href} className={`${tileClass} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1877f2]`} style={{ backgroundColor: "var(--background)" }}>
                                                {inner}
                                            </Link>
                                        ) : (
                                            <div className={tileClass} style={{ backgroundColor: "var(--background)" }}>
                                                {inner}
                                            </div>
                                        )}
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
