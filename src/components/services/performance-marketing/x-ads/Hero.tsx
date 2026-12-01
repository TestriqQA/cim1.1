"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, BadgeCheck, TrendingUp, Hash, Video, MessageSquare, Megaphone, Users, BarChart3 } from "lucide-react";

// Hero redesign (matches the approved Google Ads hero, 1 Dec 2026). The big
// logo square, its blur glow, the spinning rings and the two vague floating
// cards ("Viral Reach / #1 Trending", "High Engagement") are gone. The right
// side is the "campaign tiles" card: the X logo on a white tile, a heading and
// six icon tiles, shown on phones too (phones had no visual before). This hero
// had no formats box, so the tiles are the six Our Service card titles, under
// that section's heading. The four left pills stay (SEO keyword phrases).
// Badge: the unverifiable "#1" was dropped; its link and link text stay.
// No min-h-screen.
// Colours (user, 1 Dec 2026: "Page main color is based on the logo color"):
// X's logo is black and white, so the page accent is the theme text colour
// (black on light, white on dark) instead of the old Twitter blue #1D9BF0.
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

    const features = [
        "Real-Time Conversations",
        "Viral Potential",
        "Cultural Relevance",
        "Brand Safety",
    ];

    // The page's own six ad formats (Our Service card titles), same icons as those cards.
    const formats = [
        { icon: Hash, label: "Trend Takeover" },
        { icon: Video, label: "Vertical Video Ads" },
        { icon: MessageSquare, label: "Conversation Ads" },
        { icon: Megaphone, label: "Amplify Sponsorships" },
        { icon: Users, label: "Follower Campaigns" },
        { icon: BarChart3, label: "Performance Ads" },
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
                        backgroundImage: `linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)`,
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
                            <Link href="/" className="hover:underline transition-colors">Home</Link>
                            <ChevronRight className="w-4 h-4" />
                            <Link href="/services" className="hover:underline transition-colors">Services</Link>
                            <ChevronRight className="w-4 h-4" />
                            <Link href="/services/performance-marketing" className="hover:underline transition-colors">Performance Marketing</Link>
                            <ChevronRight className="w-4 h-4" />
                            <span style={{ color: "var(--foreground)" }}>X (Twitter) Ads</span>
                        </nav>

                        {/* Badge */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border"
                            style={{
                                borderColor: "var(--border-color)",
                                backgroundColor: "var(--card-bg)"
                            }}
                        >
                            <BadgeCheck className="w-4 h-4 flex-shrink-0" style={{ color: "var(--foreground)" }} />
                            <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                                <Link href="/services/social-media-marketing-services" className="hover:underline decoration-dotted underline-offset-4">Platform for Brand Interaction</Link>
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="text-balance text-4xl md:text-5xl lg:text-6xl font-bold leading-tight" style={{ color: "var(--foreground)" }}>
                            Ignite the <br />
                            <span style={{ color: "var(--secondary-text)" }}>
                                Conversation
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="text-lg md:text-xl max-w-xl mx-auto lg:mx-0" style={{ color: "var(--secondary-text)" }}>
                            Connect with the most influential audiences when they are most receptive. Drive relevance and results on the world&apos;s digital town square.
                        </p>

                        {/* Feature Pills (2×2 grid on phones, as on Google Ads) */}
                        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center lg:justify-start sm:gap-3">
                            {features.map((feature, idx) => (
                                <div
                                    key={idx}
                                    className={`flex gap-2 p-3 rounded-2xl border text-left ${idx === 0 || idx === 3 ? "col-span-2 flex-row items-center" : "flex-col items-start justify-center"} sm:inline-flex sm:flex-row sm:items-center sm:gap-2 sm:px-4 sm:py-2 sm:rounded-lg sm:whitespace-nowrap`}
                                    style={{
                                        borderColor: "var(--border-color)",
                                        backgroundColor: "var(--card-bg)"
                                    }}
                                >
                                    <BadgeCheck aria-hidden="true" className="w-4 h-4 flex-shrink-0" style={{ color: "var(--foreground)" }} />
                                    <span className="text-xs sm:text-sm font-medium" style={{ color: "var(--secondary-text)" }}>
                                        {feature}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Buttons (solid black / white, 21:1; no shadow; small hover grow) */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 rounded-full font-bold text-base md:text-lg text-[var(--background)] bg-[var(--foreground)] border border-transparent transition-all transform hover:scale-105 focus-visible:outline-none focus-visible:scale-105"
                            >
                                Start Trending
                                <TrendingUp aria-hidden="true" className="w-5 h-5 ml-2" />
                            </Link>
                            <Link
                                href="#process"
                                className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 rounded-full font-semibold text-base md:text-lg border transition-all hover:bg-accent"
                                style={{
                                    borderColor: "var(--border-color)",
                                    color: "var(--foreground)"
                                }}
                            >
                                View Strategy
                            </Link>
                        </div>
                    </div>

                    {/* Right: the six ad formats as icon tiles. 3 across from 375px,
                        2 across below. Labels are 11px up to 400px ("Conversation"
                        and "Sponsorships" are ~77px at 12px; a 3-across tile has
                        ~76px for text at 375). */}
                    <div
                        className="w-full max-w-xl mx-auto lg:max-w-none px-3 py-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl"
                        style={{
                            backgroundColor: "var(--card-bg)",
                        }}
                    >
                        <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl sm:rounded-2xl bg-white flex items-center justify-center flex-shrink-0">
                                <Image
                                    src="/images/techstack_logos/X-logo-hero-image.png"
                                    alt="X Ads"
                                    width={32}
                                    height={32}
                                    className="w-7 h-7 md:w-8 md:h-8 object-contain"
                                />
                            </div>
                            <p className="text-base sm:text-lg md:text-xl font-bold text-left" style={{ color: "var(--foreground)" }}>
                                Formats that Stop the Scroll
                            </p>
                        </div>

                        <ul className="grid grid-cols-3 auto-rows-fr gap-1.5 sm:gap-3">
                            {formats.map((format) => {
                                const Icon = format.icon;
                                return (
                                    <li key={format.label}>
                                        <div
                                            className={`group h-full flex flex-col items-center justify-center gap-1.5 sm:gap-2 px-1 sm:px-1.5 py-3 sm:py-4 md:py-5 rounded-xl sm:rounded-2xl text-center transition-colors duration-300 motion-reduce:transition-none`}
                                            style={{ backgroundColor: "var(--background)" }}
                                        >
                                            <span
                                                className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[var(--foreground)] group-hover:!text-[var(--background)]"
                                                style={{ backgroundColor: "color-mix(in srgb, var(--foreground) 8%, transparent)", color: "var(--foreground)" }}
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
