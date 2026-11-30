import { ArrowRight, Home, ChevronRight, TrendingUp, Users, Zap, Share2, BarChart3, Target } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
    return (
        <section
            className="relative overflow-hidden transition-colors duration-300"
            style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}
        >
            <div className="mx-auto px-4 sm:px-6 md:px-12 xl:px-20 py-8 md:py-12 relative">
                {/* Breadcrumbs */}
                <nav
                    className="flex flex-wrap items-center gap-x-1 gap-y-1 text-sm mb-5 justify-center lg:justify-start"
                    aria-label="Breadcrumb"
                >
                    <Link
                        href="/"
                        className="flex items-center gap-1 hover:underline transition-colors p-2"
                        style={{ color: "var(--secondary-text)" }}
                    >
                        <Home className="w-4 h-4" />
                        Home
                    </Link>

                    <ChevronRight className="w-4 h-4" style={{ color: "var(--secondary-text)" }} />

                    <Link
                        href="/services"
                        className="hover:underline transition-colors p-2"
                        style={{ color: "var(--secondary-text)" }}
                    >
                        Services
                    </Link>

                    <ChevronRight className="w-4 h-4" style={{ color: "var(--secondary-text)" }} />

                    <span
                        className="font-semibold p-2"
                        style={{ color: "var(--accent-teal-text)" }}
                    >
                        Social Media Marketing
                    </span>
                </nav>

                <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

                    {/* LEFT CONTENT */}
                    <div
                        className="text-center lg:text-left"
                    >
                        {/* Badge */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border transition-colors"
                            style={{
                                background:
                                    "linear-gradient(90deg, color-mix(in srgb, var(--brand-teal) 8%, transparent), color-mix(in srgb, var(--brand-cyan) 8%, transparent))",
                                borderColor: "color-mix(in srgb, var(--brand-teal) 20%, transparent)",
                                color: "var(--accent-teal-text)",
                            }}
                        >
                            <Share2 className="w-4 h-4" style={{ color: "var(--brand-teal)" }} />
                            <span className="text-sm font-semibold">Social Media Marketing</span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold leading-tight">
                            <span
                                className="bg-clip-text text-transparent"
                                style={{
                                    background:
                                        "var(--foreground)",
                                    WebkitBackgroundClip: "text",
                                    color: "transparent",
                                }}
                            >
                                SMM Agency: <span style={{ color: "var(--accent-teal-text)", fontWeight: 800 }}>Social Media Marketing Services</span>
                            </span>
                        </h1>

                        {/* Underline */}
                        <div
                            className="w-32 h-1.5 mb-8 rounded-full lg:mx-0 mx-auto mt-4"
                            style={{
                                background:
                                    "linear-gradient(90deg, var(--brand-teal), var(--brand-cyan))",
                            }}
                        />

                        {/* Tagline */}
                        <p className="text-lg md:text-xl mb-8 leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                            In today's hyper-competitive digital landscape, your brand needs more than just "likes"-it needs a strategic engine that drives real business results. As an expert Social Media Marketing and Social Media Advertising Agency, we don't just post content; we engineer comprehensive social media marketing ecosystems designed to dominate your niche.
                        </p>

                        {/* Feature Highlights */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:grid-cols-[repeat(2,max-content)] xl:grid-cols-[repeat(3,max-content)] lg:gap-2.5 mb-8">
                            <div className="flex flex-col md:flex-row items-center justify-center md:justify-start lg:justify-center text-center md:text-left gap-2 md:gap-3 lg:gap-2.5 p-3 lg:px-2.5 lg:py-2.5 rounded-xl"
                                style={{
                                    backgroundColor: "color-mix(in srgb, var(--brand-teal) 8%, transparent)",
                                }}
                            >
                                <TrendingUp className="w-5 h-5 flex-shrink-0" style={{ color: "var(--brand-teal)" }} />
                                <span className="text-xs min-[360px]:text-sm font-semibold lg:whitespace-nowrap" style={{ color: "var(--foreground)" }}>
                                    Growth-Focused
                                </span>
                            </div>
                            <div className="flex flex-col md:flex-row items-center justify-center md:justify-start lg:justify-center text-center md:text-left gap-2 md:gap-3 lg:gap-2.5 p-3 lg:px-2.5 lg:py-2.5 rounded-xl"
                                style={{
                                    backgroundColor: "color-mix(in srgb, var(--brand-teal) 8%, transparent)",
                                }}
                            >
                                <Users className="w-5 h-5 flex-shrink-0" style={{ color: "var(--brand-teal)" }} />
                                <span className="text-xs min-[360px]:text-sm font-semibold lg:whitespace-nowrap" style={{ color: "var(--foreground)" }}>
                                    Community Built
                                </span>
                            </div>
                            <div className="flex flex-col md:flex-row items-center justify-center md:justify-start lg:justify-center text-center md:text-left gap-2 md:gap-3 lg:gap-2.5 p-3 lg:px-2.5 lg:py-2.5 rounded-xl"
                                style={{
                                    backgroundColor: "color-mix(in srgb, var(--brand-teal) 8%, transparent)",
                                }}
                            >
                                <Zap className="w-5 h-5 flex-shrink-0" style={{ color: "var(--brand-teal)" }} />
                                <span className="text-xs min-[360px]:text-sm font-semibold lg:whitespace-nowrap" style={{ color: "var(--foreground)" }}>
                                    Data-Driven
                                </span>
                            </div>
                            <div className="flex flex-col md:flex-row items-center justify-center md:justify-start lg:justify-center text-center md:text-left gap-2 md:gap-3 lg:gap-2.5 p-3 lg:px-2.5 lg:py-2.5 rounded-xl"
                                style={{
                                    backgroundColor: "color-mix(in srgb, var(--brand-teal) 8%, transparent)",
                                }}
                            >
                                <Share2 className="w-5 h-5 flex-shrink-0" style={{ color: "var(--brand-teal)" }} />
                                <span className="text-xs min-[360px]:text-sm font-semibold lg:whitespace-nowrap" style={{ color: "var(--foreground)" }}>
                                    Multi-Platform
                                </span>
                            </div>
                            <div className="flex flex-col md:flex-row items-center justify-center md:justify-start lg:justify-center text-center md:text-left gap-2 md:gap-3 lg:gap-2.5 p-3 lg:px-2.5 lg:py-2.5 rounded-xl"
                                style={{
                                    backgroundColor: "color-mix(in srgb, var(--brand-teal) 8%, transparent)",
                                }}
                            >
                                <BarChart3 className="w-5 h-5 flex-shrink-0" style={{ color: "var(--brand-teal)" }} />
                                <span className="text-xs min-[360px]:text-sm font-semibold lg:whitespace-nowrap" style={{ color: "var(--foreground)" }}>
                                    ROI Proven
                                </span>
                            </div>
                            <div className="flex flex-col md:flex-row items-center justify-center md:justify-start lg:justify-center text-center md:text-left gap-2 md:gap-3 lg:gap-2.5 p-3 lg:px-2.5 lg:py-2.5 rounded-xl"
                                style={{
                                    backgroundColor: "color-mix(in srgb, var(--brand-teal) 8%, transparent)",
                                }}
                            >
                                <Target className="w-5 h-5 flex-shrink-0" style={{ color: "var(--brand-teal)" }} />
                                <span className="text-xs min-[360px]:text-sm font-semibold lg:whitespace-nowrap" style={{ color: "var(--foreground)" }}>
                                    Targeted Reach
                                </span>
                            </div>
                        </div>

                        {/* Stats Section */}
                        <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-8 p-4 sm:p-6 rounded-2xl"
                            style={{
                                backgroundColor: "color-mix(in srgb, var(--card-bg) 90%, transparent)",
                                border: "1px solid var(--border-color)",
                            }}
                        >
                            {/* All three stats share one size (responsive check,
                                30 Nov 2026). "Proven" used to be smaller, with a 10px
                                uppercase label. Numbers are 30px from 1024 to 1279px,
                                where the hero's left column leaves each stat only
                                ~114px (36px "Proven" is 123px wide), and 36px from
                                768px and from 1280px. */}
                            <div className="text-center">
                                <div className="text-xl md:text-4xl lg:text-3xl xl:text-4xl font-bold mb-1"
                                    style={{
                                        background: "linear-gradient(90deg, var(--brand-teal), var(--brand-cyan))",
                                        WebkitBackgroundClip: "text",
                                        color: "transparent",
                                    }}
                                >
                                    Proven
                                </div>
                                <div className="text-xs md:text-sm" style={{ color: "var(--secondary-text)" }}>
                                    Campaigns
                                </div>
                            </div>
                            <div className="text-center">
                                <div className="text-xl md:text-4xl lg:text-3xl xl:text-4xl font-bold mb-1"
                                    style={{
                                        background: "linear-gradient(90deg, var(--brand-teal), var(--brand-cyan))",
                                        WebkitBackgroundClip: "text",
                                        color: "transparent",
                                    }}
                                >
                                    Broad
                                </div>
                                <div className="text-xs md:text-sm" style={{ color: "var(--secondary-text)" }}>
                                    Reach
                                </div>
                            </div>
                            <div className="text-center">
                                <div className="text-xl md:text-4xl lg:text-3xl xl:text-4xl font-bold mb-1"
                                    style={{
                                        background: "linear-gradient(90deg, var(--brand-teal), var(--brand-cyan))",
                                        WebkitBackgroundClip: "text",
                                        color: "transparent",
                                    }}
                                >
                                    300%
                                </div>
                                <div className="text-xs md:text-sm" style={{ color: "var(--secondary-text)" }}>
                                    ROI Increase
                                </div>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-6 py-3 md:px-8 md:py-4 rounded-full text-sm md:text-base font-semibold shadow-lg" style={{ background: "linear-gradient(135deg, var(--brand-teal), var(--brand-cyan))", color: "white" }}>
                                Start Growing Now
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>

                    {/* RIGHT VISUAL ELEMENT */}
                    <div
                        className="relative flex flex-col items-center gap-8 lg:gap-12 justify-center mt-0 lg:-mt-15"
                    >

                        {/* Feature Card */}
                        <div
                            className="relative flex items-center justify-center rounded-3xl shadow-2xl border max-w-lg w-full"
                            style={{
                                backgroundColor: "var(--card-bg)",
                                borderColor: "var(--border-color)",
                            }}
                        >
                            <Image
                                src="/images/services-images/smm-hero-image.png"
                                alt="Social Media Marketing"
                                width={638}
                                height={565}
                                priority
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 638px"
                                className="w-[90%] h-[90%] rounded-3xl p-5"
                                placeholder="blur"
                                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUH/8QAIhAAAgEDAwUBAAAAAAAAAAAAAQIDAAQRBRIhBhMiMUFR/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAYEQEBAQEBAAAAAAAAAAAAAAABAgADEf/aAAwDAQACEQMRAD8AzTR9I1C5sY57izt7eKVQ8Ud1KImkU8g7cEgH5nHNWP6Y/EfxSlFNmSuf/9k="
                            />
                        </div>
                        {/* Additional Info Section */}
                        <div
                            className="w-full p-4 sm:p-6 rounded-2xl border"
                            style={{
                                backgroundColor: "var(--card-bg)",
                                borderColor: "var(--border-color)",
                                backdropFilter: "blur(10px)",
                            }}
                        >
                            <h2 className="text-xl font-bold mb-3" style={{ color: "var(--foreground)" }}>
                                Why Choose Us?
                            </h2>
                            <p className="text-sm mb-4" style={{ color: "var(--secondary-text)" }}>
                                We combine <Link href="/services/performance-marketing" className="underline underline-offset-2 hover:text-[var(--accent-teal-text)] hover:underline transition-colors">data-driven strategies</Link> with creative storytelling to build meaningful connections and drive real business growth.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <Link href="/blog/content-marketing-strategies-work"
                                    className="px-3 py-1 rounded-full text-xs font-semibold hover:bg-[color-mix(in srgb, var(--brand-teal) 25%, transparent)] transition-colors"
                                    style={{
                                        backgroundColor: "color-mix(in srgb, var(--brand-teal) 15%, transparent)",
                                        color: "var(--accent-teal-text)",
                                    }}
                                >
                                    Content Strategy
                                </Link>
                                <span
                                    className="px-3 py-1 rounded-full text-xs font-semibold"
                                    style={{
                                        backgroundColor: "color-mix(in srgb, var(--brand-teal) 15%, transparent)",
                                        color: "var(--accent-teal-text)",
                                    }}
                                >
                                    Community Mgmt
                                </span>
                                <Link href="/services/performance-marketing"
                                    className="px-3 py-1 rounded-full text-xs font-semibold hover:bg-[color-mix(in srgb, var(--brand-teal) 25%, transparent)] transition-colors"
                                    style={{
                                        backgroundColor: "color-mix(in srgb, var(--brand-teal) 15%, transparent)",
                                        color: "var(--accent-teal-text)",
                                    }}
                                >
                                    Paid Ads
                                </Link>
                                <Link href="/services/performance-marketing"
                                    className="px-3 py-1 rounded-full text-xs font-semibold hover:bg-[color-mix(in srgb, var(--brand-teal) 25%, transparent)] transition-colors"
                                    style={{
                                        backgroundColor: "color-mix(in srgb, var(--brand-teal) 15%, transparent)",
                                        color: "var(--accent-teal-text)",
                                    }}
                                >
                                    Analytics
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
