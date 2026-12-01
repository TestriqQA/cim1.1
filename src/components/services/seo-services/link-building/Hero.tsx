"use client";

import Link from "next/link";
import Image from "next/image";
import { Link2, ArrowRight, ExternalLink, Globe, Award, Crown, CheckCircle2, UserPen, Megaphone, Mail, Newspaper, FilePen, BookMarked } from "lucide-react";

export default function Hero() {
    // Link Building Cyan theme color
    const linkCyan = "#06b6d4";

    const features = [
        "White-Hat Strategy",
        "High DA Links",
        "Niche Relevance",
        "Transparent Reporting",
    ];

    return (
        <section
            className="relative pt-14 pb-16 transition-colors duration-300 overflow-hidden"
            style={{ backgroundColor: "var(--background)" }}
        >
            {/* Animated Background - Connecting Links */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">

                {/* Animated Link Chain Pattern */}
                <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="linkPattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                            <circle cx="10" cy="10" r="3" fill={linkCyan} className="animate-pulse" />
                            <circle cx="90" cy="90" r="3" fill={linkCyan} className="animate-pulse" style={{ animationDelay: "0.5s" }} />
                            <line x1="10" y1="10" x2="90" y2="90" stroke={linkCyan} strokeWidth="1" strokeDasharray="5,5" className="animate-dash" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#linkPattern)" />
                </svg>

                {/* Floating Link Icons */}
                <div className="absolute top-20 left-[10%] animate-float">
                    <Link2 className="w-8 h-8 opacity-20" style={{ color: linkCyan }} />
                </div>
                <div className="absolute top-40 right-[15%] animate-float-delayed">
                    <ExternalLink className="w-6 h-6 opacity-15" style={{ color: linkCyan }} />
                </div>
                <div className="absolute bottom-32 left-[20%] animate-float-slow">
                    <Globe className="w-10 h-10 opacity-10" style={{ color: linkCyan }} />
                </div>
            </div>

            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left Content */}
                    <div className="space-y-8 text-center lg:text-left">
                        {/* Breadcrumbs */}
                        <nav className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 text-sm" style={{ color: "var(--secondary-text)" }}>
                            <Link href="/" className="hover:underline">Home</Link>
                            <span>/</span>
                            <Link href="/services" className="hover:underline">Services</Link>
                            <span>/</span>
                            <Link href="/services/seo-services" className="hover:underline">SEO</Link>
                            <span>/</span>
                            <span style={{ color: "var(--accent-cyan-text)" }}>Link Building</span>
                        </nav>

                        {/* Badge */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border shadow-sm"
                            style={{
                                backgroundColor: `${linkCyan}10`,
                                borderColor: `${linkCyan}30`,
                            }}
                        >
                            <Award className="w-4 h-4" style={{ color: linkCyan }} />
                            <span className="text-sm font-semibold" style={{ color: "var(--accent-cyan-text)" }}>
                                Authority Building
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold mb-6 leading-tight" style={{ color: "var(--foreground)" }}>
                            SEO Backlink Agency for{" "}
                            <span
                                className="bg-clip-text text-transparent"
                                style={{
                                    backgroundImage: `linear-gradient(135deg, ${linkCyan}, #3b82f6)`,
                                }}
                            >
                                Authority-Building Links
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="text-lg md:text-xl mb-8 max-w-xl mx-auto lg:mx-0" style={{ color: "var(--secondary-text)" }}>
                            Acquire high-quality, relevant backlinks from authoritative websites. Our white-hat link building strategies boost your <Link href="/services/seo-services/technical-seo-services" className="underline underline-offset-2 hover:underline" style={{ color: "var(--accent-cyan-text)" }}>domain authority</Link> and <Link href="/services/seo-services/on-page-seo-services" className="underline underline-offset-2 hover:underline" style={{ color: "var(--accent-cyan-text)" }}>organic rankings</Link>.
                        </p>

                        {/* Feature Pills */}
                        {/* Phones: 2 x 2 equal pills; flex row from 640 (Technical SEO set, 30 Nov 2026). */}
                        <div className="grid grid-cols-2 auto-rows-fr gap-2 sm:flex sm:flex-wrap sm:justify-center lg:justify-start sm:gap-3 mb-8">
                            {features.map((feature, idx) => (
                                <div
                                    key={idx}
                                    className="flex items-center justify-center gap-2 px-2.5 sm:px-4 py-2 rounded-full border"
                                    style={{
                                        borderColor: "var(--border-color)",
                                        backgroundColor: "var(--card-bg)",
                                    }}
                                >
                                    <CheckCircle2 aria-hidden="true" className="w-4 h-4 flex-shrink-0" style={{ color: linkCyan }} />
                                    <span className="text-xs sm:text-sm font-medium" style={{ color: "var(--foreground)" }}>
                                        {feature}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            {/* Cyan glow (boxShadow 0 4px 20px) removed (Technical SEO set,
                                30 Nov 2026); phones get full-width buttons. */}
                            <Link
                                href="/contact"
                                className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base md:text-lg text-white transition-all transform hover:scale-105"
                                style={{
                                    background: `linear-gradient(135deg, ${linkCyan}, #3b82f6)`,
                                }}
                            >
                                Start Link Building
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Link>
                            <Link
                                href="#process"
                                className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold border transition-all hover:bg-accent"
                                style={{
                                    borderColor: "var(--border-color)",
                                    color: "var(--foreground)",
                                }}
                            >
                                Our Process
                            </Link>
                        </div>
                    </div>

                    {/* Right Side - Hero Image */}
                    <div className="relative hidden lg:flex flex-col gap-6">
                        {/* Main Visual Container */}
                        <div className="relative flex items-center justify-center">
                            <div
                                className="relative w-full max-w-lg aspect-square rounded-3xl overflow-hidden border flex items-center justify-center"
                                style={{
                                    borderColor: `${linkCyan}30`,
                                    backgroundColor: "var(--card-bg)",
                                }}
                            >
                                {/* Hero Image */}
                                <div className="w-full h-full relative p-8">
                                    <Image
                                        src="/images/techstack_logos/Backlinks-logo-hero-image.webp"
                                        alt="Link Building"
                                        fill
                                        className="object-contain"
                                    />
                                </div>

                                {/* Glow and the two decorative rings behind the image (one a
                                    spinning dashed ring) removed (Technical SEO set, 30 Nov 2026). */}
                            </div>

                            {/* Floating Info Card - Bottom Left */}
                            <div
                                className="absolute -bottom-4 -left-4 p-4 rounded-2xl border shadow-xl"
                                style={{
                                    borderColor: "var(--border-color)",
                                    backgroundColor: "var(--card-bg)"
                                }}
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                                        style={{ backgroundColor: `${linkCyan}15` }}
                                    >
                                        {/* Crown = top authority (was Award, the hero pill's icon). */}
                                        <Crown aria-hidden="true" className="w-6 h-6" style={{ color: linkCyan }} />
                                    </div>
                                    <div>
                                        <p className="font-semibold" style={{ color: "var(--foreground)" }}>
                                            DA 50+ Avg
                                        </p>
                                        <p className="text-sm" style={{ color: "var(--secondary-text)" }}>
                                            High Authority Links
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* The vague "More Traffic / Avg. Growth" stat card (top right)
                                was removed, as on Technical, On-Page and Local SEO (30 Nov
                                2026): it had no real number. "DA 50+ Avg" stays. */}
                        </div>

                        {/* Strategy Pills */}
                        <div
                            className="p-5 rounded-2xl border mt-4"
                            style={{
                                borderColor: "var(--border-color)",
                                backgroundColor: "var(--card-bg)"
                            }}
                        >
                            <p className="text-sm font-semibold mb-3" style={{ color: "var(--foreground)" }}>
                                Link Building Strategies
                            </p>
                            {/* Equal icon tiles, icon above label (Technical SEO set, 30 Nov
                                2026), all 6 in one row. Icons match the same strategies
                                elsewhere on the page: guest posts = UserPen (an author),
                                Digital PR = Megaphone, outreach = Mail, HARO = Newspaper
                                (journalist requests), niche edits = FilePen (editing an
                                existing article), resource links = BookMarked. */}
                            <div className="grid grid-cols-6 gap-1.5 xl:gap-2">
                                {[
                                    { label: "Guest Posts", icon: UserPen },
                                    { label: "Digital PR", icon: Megaphone },
                                    { label: "Outreach", icon: Mail },
                                    { label: "HARO", icon: Newspaper },
                                    { label: "Niche Edits", icon: FilePen },
                                    { label: "Resource Links", icon: BookMarked },
                                ].map(({ label, icon: Icon }) => (
                                    <span
                                        key={label}
                                        className="flex flex-col items-center justify-center gap-1.5 px-1 py-2.5 rounded-xl text-[11px] xl:text-xs font-medium leading-tight text-center border"
                                        style={{
                                            borderColor: `${linkCyan}30`,
                                            backgroundColor: "var(--background)",
                                            color: "var(--secondary-text)"
                                        }}
                                    >
                                        <Icon aria-hidden="true" className="w-4 h-4 flex-shrink-0" style={{ color: linkCyan }} />
                                        {label}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CSS for custom animations */}
            <style jsx>{`
                @keyframes dash {
                    to {
                        stroke-dashoffset: -100;
                    }
                }
                .animate-dash {
                    animation: dash 10s linear infinite;
                }
            `}</style>
        </section>
    );
}
