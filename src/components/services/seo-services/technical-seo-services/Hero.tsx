"use client";

import { ArrowRight, ChevronRight, Code, Settings, Zap, Server, Gauge, ListTree, Bot, Lock, Braces, Smartphone } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
    // Technical SEO Purple theme color
    const techPurple = "#8B5CF6";

    return (
        <section
            className="relative pt-14 pb-16 transition-colors duration-300 overflow-hidden"
            style={{ backgroundColor: "var(--background)" }}
        >
            {/* Background */}
            <div
                className="absolute inset-0 z-0"
            >
                {/* Grid Pattern */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `linear-gradient(${techPurple} 1px, transparent 1px), linear-gradient(90deg, ${techPurple} 1px, transparent 1px)`,
                        backgroundSize: "40px 40px",
                    }}
                />
            </div>

            <style jsx>{`
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes float-gentle {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
                .animate-slideUp {
                    animation: slideUp 0.6s ease-out forwards;
                }
                .animate-fadeIn {
                    animation: fadeIn 0.8s ease-out forwards;
                }
                .animate-float-gentle {
                    animation: float-gentle 4s ease-in-out infinite;
                }
                .delay-100 { animation-delay: 0.1s; }
                .delay-200 { animation-delay: 0.2s; }
                .delay-300 { animation-delay: 0.3s; }
                .delay-400 { animation-delay: 0.4s; }
                .delay-500 { animation-delay: 0.5s; }
            `}</style>

            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Text Content */}
                    <div className="space-y-8 text-center lg:text-left">
                        {/* Breadcrumbs */}
                        <nav className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 text-sm" style={{ color: "var(--secondary-text)" }}>
                            <Link href="/" className="hover:underline">Home</Link>
                            <ChevronRight className="w-4 h-4" />
                            <Link href="/services" className="hover:underline">Services</Link>
                            <ChevronRight className="w-4 h-4" />
                            <Link href="/services/seo-services" className="hover:underline">SEO</Link>
                            <ChevronRight className="w-4 h-4" />
                            <span style={{ color: "var(--accent-violet-text)" }}>Technical SEO</span>
                        </nav>

                        {/* Badge */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border shadow-sm animate-fadeIn"
                            style={{
                                backgroundColor: `${techPurple}10`,
                                borderColor: `${techPurple}30`,
                            }}
                        >
                            <Code className="w-4 h-4" style={{ color: techPurple }} />
                            <Link href="/about" className="hover:underline">
                                <span className="text-sm font-semibold" style={{ color: "var(--accent-violet-text)" }}>
                                    Technical SEO Experts
                                </span>
                            </Link>
                        </div>

                        {/* Title */}
                        <h1
                            className="text-4xl md:text-5xl lg:text-5xl font-bold leading-tight animate-slideUp"
                            style={{ color: "var(--foreground)" }}
                        >
                            Technical SEO Agency for{" "}
                            <span className="relative inline-block" style={{ color: "var(--accent-violet-text)" }}>
                                Faster, Crawlable Sites
                                <svg
                                    className="absolute w-full h-3 -bottom-2 left-0 opacity-50"
                                    style={{ color: techPurple }}
                                    viewBox="0 0 100 10"
                                    preserveAspectRatio="none"
                                >
                                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
                                </svg>
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 animate-slideUp delay-100" style={{ color: "var(--secondary-text)" }}>
                            Stop letting technical debt bury your rankings. Our <strong><Link href="/services/seo-services" className="underline underline-offset-2 hover:text-[var(--accent-violet-text)] transition-colors">Technical SEO company</Link></strong> specializes in building a flawless technical foundation that search engines love. From <strong><Link href="/blog/web-performance-optimization-speed" className="underline underline-offset-2 hover:text-[var(--accent-violet-text)] transition-colors">website performance analysis</Link></strong> to advanced <strong><Link href="/contact" className="underline underline-offset-2 hover:text-[var(--accent-violet-text)] transition-colors">technical SEO consulting</Link></strong>, we ensure your site is built for the global stage.
                        </p>

                        {/* Feature Pills */}
                        <div className="grid grid-cols-2 auto-rows-fr gap-2 sm:flex sm:flex-wrap sm:justify-center lg:justify-start sm:gap-3 animate-slideUp delay-200">
                            {[
                                "100% Mobile-First",
                                "<2s Load Time",
                                "High Availability",
                                "All Green Core Web Vitals",
                            ].map((feature, idx) => (
                                <div
                                    key={idx}
                                    className="flex items-center justify-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-md border backdrop-blur-sm"
                                    style={{
                                        backgroundColor: "var(--card-bg)",
                                        borderColor: `${techPurple}30`
                                    }}
                                >
                                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: techPurple }} />
                                    <span className="text-xs sm:text-sm font-medium" style={{ color: "var(--foreground)" }}>{feature}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 animate-slideUp delay-300">
                            <Link
                                href="/contact"
                                className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-white transition-all transform hover:scale-105 hover:shadow-lg"
                                style={{ backgroundColor: "#6d28d9" }}
                            >
                                Get Technical Audit
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Link>

                            <Link
                                href="#process"
                                className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold border transition-all hover:bg-accent"
                                style={{
                                    borderColor: "var(--border-color)",
                                    color: "var(--foreground)"
                                }}
                            >
                                Our Process
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-row sm:items-center sm:justify-center lg:justify-start sm:gap-8 pt-6 border-t animate-slideUp delay-400" style={{ borderColor: "var(--border-color)" }}>
                            <div className="text-center lg:text-left">
                                <p className="text-xl sm:text-3xl font-bold" style={{ color: "var(--accent-violet-text)" }}>100%</p>
                                <p className="text-xs sm:text-sm" style={{ color: "var(--secondary-text)" }}>Mobile-First Compliance</p>
                            </div>
                            <div className="w-px h-10 hidden sm:block" style={{ backgroundColor: "var(--border-color)" }} />
                            <div className="text-center lg:text-left">
                                <p className="text-xl sm:text-3xl font-bold" style={{ color: "var(--accent-violet-text)" }}>&lt;2s</p>
                                <p className="text-xs sm:text-sm" style={{ color: "var(--secondary-text)" }}>Load Time Target</p>
                            </div>
                            <div className="w-px h-10 hidden sm:block" style={{ backgroundColor: "var(--border-color)" }} />
                            <div className="text-center lg:text-left">
                                <p className="text-xl sm:text-3xl font-bold" style={{ color: "var(--accent-violet-text)" }}>High</p>
                                <p className="text-xs sm:text-sm" style={{ color: "var(--secondary-text)" }}>Server Uptime & SSL</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Visual */}
                    <div className="relative hidden lg:flex flex-col gap-6 animate-fadeIn delay-500">
                        {/* Main Visual Container */}
                        <div className="relative flex items-center justify-center">
                            <div
                                className="relative w-full max-w-lg aspect-square rounded-3xl overflow-hidden border flex items-center justify-center animate-float-gentle"
                                style={{
                                    borderColor: `${techPurple}30`,
                                    backgroundColor: "var(--card-bg)",
                                }}
                            >
                                {/* Purple glow and the two decorative rings behind the
                                    image removed (user, 30 Nov 2026). */}
                                {/* Technical SEO Hero Image */}
                                <div className="w-[90%] h-[90%] relative flex items-center justify-center">
                                    <Image
                                        src="/images/techstack_logos/technical-seo-hero-image.svg"
                                        alt="Technical SEO"
                                        width={450}
                                        height={450}
                                        className="object-contain"
                                    />
                                </div>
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
                                        style={{ backgroundColor: `${techPurple}15` }}
                                    >
                                        <Zap className="w-6 h-6" style={{ color: techPurple }} />
                                    </div>
                                    <div>
                                        <p className="font-semibold" style={{ color: "var(--foreground)" }}>
                                            Core Web Vitals
                                        </p>
                                        <p className="text-sm" style={{ color: "var(--secondary-text)" }}>
                                            All Green Scores
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Stats Card - Top Right */}
                            <div
                                className="absolute -top-4 -right-4 p-4 rounded-2xl border shadow-xl"
                                style={{
                                    borderColor: "var(--border-color)",
                                    backgroundColor: "var(--card-bg)"
                                }}
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                                        style={{ backgroundColor: `${techPurple}15` }}
                                    >
                                        <Server className="w-6 h-6" style={{ color: techPurple }} />
                                    </div>
                                    <div>
                                        <p className="font-semibold" style={{ color: "var(--foreground)" }}>
                                            High
                                        </p>
                                        <p className="text-sm" style={{ color: "var(--secondary-text)" }}>
                                            Server Uptime
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Platform Pills */}
                        <div
                            className="p-5 rounded-2xl border mt-4"
                            style={{
                                borderColor: "var(--border-color)",
                                backgroundColor: "var(--card-bg)"
                            }}
                        >
                            <p className="text-sm font-semibold mb-3" style={{ color: "var(--foreground)" }}>
                                Technical Elements We Optimize
                            </p>
                            {/* All 6 in one row (user, 30 Nov 2026): side-by-side pills need
                                ~708px but the box has 375px inside at 1024 (472 at 1280),
                                so each element is an equal tile with its icon above the
                                label, and long labels break onto two centred lines. */}
                            <div className="grid grid-cols-6 gap-1.5 xl:gap-2">
                                {/* Icon for each element (user, 30 Nov 2026): speed =
                                    Gauge (site-wide performance icon), sitemap = ListTree,
                                    robots.txt = Bot, HTTPS = Lock, structured data =
                                    Braces (JSON-LD), mobile = Smartphone. */}
                                {[
                                    { label: "Site Speed", icon: Gauge },
                                    { label: "XML Sitemaps", icon: ListTree },
                                    { label: "Robots.txt", icon: Bot },
                                    { label: "HTTPS", icon: Lock },
                                    { label: "Structured Data", icon: Braces },
                                    { label: "Mobile UX", icon: Smartphone },
                                ].map(({ label, icon: Icon }) => (
                                    <span
                                        key={label}
                                        className="flex flex-col items-center justify-center gap-1.5 px-1 py-2.5 rounded-xl text-[11px] xl:text-xs font-medium leading-tight text-center border"
                                        style={{
                                            borderColor: `${techPurple}30`,
                                            backgroundColor: "var(--background)",
                                            color: "var(--secondary-text)"
                                        }}
                                    >
                                        <Icon aria-hidden="true" className="w-4 h-4 flex-shrink-0" style={{ color: techPurple }} />
                                        {label}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
