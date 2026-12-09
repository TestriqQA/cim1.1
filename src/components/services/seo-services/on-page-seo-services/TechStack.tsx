"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Layers, ScanSearch, SlidersHorizontal, Activity } from "lucide-react";

// Same layout as the Technical SEO and Python & Django Tech Stacks (Technical
// SEO set, 30 Nov 2026): icon tabs, one bordered box with the open tab's name
// and a short line, and logo cards on white tiles. This page's green replaces
// the purple; its own tools, heading and intro are unchanged. Analysis has 6
// tools (2 then 3 across) and the other tabs 4 (2 then 4 across), so no card
// is ever alone on a row.
export default function TechStack() {
    const [activeCategory, setActiveCategory] = useState(0);
    // The fade-in runs only after a real tab switch: this component's <style jsx>
    // CSS is injected on the client, so animating on first load would flash.
    const [switched, setSwitched] = useState(false);

    // The content box eases between heights when the tab changes. The height is
    // fixed only for the 400ms of the change; at rest it is auto, so a resize
    // (or printing) can never clip the cards.
    const boxRef = useRef<HTMLDivElement>(null);
    const fromHeight = useRef<number | null>(null);

    const selectCategory = (idx: number) => {
        if (idx === activeCategory) return;
        fromHeight.current = boxRef.current?.offsetHeight ?? null;
        setActiveCategory(idx);
        setSwitched(true);
    };

    useLayoutEffect(() => {
        const box = boxRef.current;
        const from = fromHeight.current;
        fromHeight.current = null;
        if (!box || from === null) return;
        box.style.height = "";
        const to = box.offsetHeight; // natural height with the new cards
        if (from === to) return;
        box.style.height = `${from}px`;
        void box.offsetHeight; // apply the start height before animating
        box.style.height = `${to}px`;
        const release = () => {
            box.style.height = "";
        };
        box.addEventListener("transitionend", release, { once: true });
        const fallback = window.setTimeout(release, 450);
        return () => {
            window.clearTimeout(fallback);
            box.removeEventListener("transitionend", release);
        };
    }, [activeCategory]);

    // SEO Green theme color
    const seoGreen = "#22C55E";

    // Tab icons: analysis = ScanSearch (crawl and audit), optimization =
    // SlidersHorizontal (tuning the page), monitoring = Activity (site-wide).
    const categories: {
        id: string;
        title: string;
        /** Short line under the tab name (approved pattern, Technical SEO). */
        description: string;
        icon: typeof Activity;
        /** zoom: CSS scale for a logo file with wide empty margins (Ahrefs).
            alt: the first logo's alt text when the card names two tools.
            logo2: a second tool's logo, shown on its own tile beside the first. */
        technologies: { name: string; description: string; logo: string; alt?: string; link?: string; zoom?: number; logo2?: { src: string; alt: string } }[];
    }[] = [
        {
            id: "analysis",
            title: "Analysis Tools",
            description: "Audits, keyword gaps and content scoring",
            icon: ScanSearch,
            technologies: [
                { name: "Screaming Frog", description: "Deep-crawl technical on-page SEO audits.", logo: "/images/organic_growth_and_seo/screaming-frog-logo.png", link: "/services/seo-services/technical-seo-services" },
                // "Semrush" is the brand's current spelling; the Ahrefs file is a
                // small wordmark in a 512px square, so it is zoomed to fill the tile.
                // The card names two tools, so it shows both logos (user, 30 Nov
                // 2026). Semrush-icon.png is the current purple mark from
                // semrush.com; the old orange semrush-logo.png stays for other pages.
                { name: "Ahrefs & Semrush", description: "Competitive keyword mapping and gap analysis.", logo: "/images/organic_growth_and_seo/Ahrefs-logo.png", alt: "Ahrefs", link: "/services/seo-services/link-building", zoom: 1.45, logo2: { src: "/images/techstack_logos/Semrush-icon.png", alt: "Semrush" } },
                // Current names and marks, checked on the brands' own sites (30 Nov
                // 2026): Surfer SEO is now "Surfer" (surfer.ai), and Hotjar is now
                // part of Contentsquare. The old logo files stay; other pages use them.
                { name: "Surfer", description: "Real-time content relevance and quality optimization.", logo: "/images/techstack_logos/Surfer-logo.png", link: "/services/seo-services/seo-content-writing-services" },
                { name: "Google Search Console", description: "Monitoring Core Web Vitals optimization and indexing.", logo: "/images/organic_growth_and_seo/google-search-console-logo.webp", link: "/services/seo-services/technical-seo-services" },
                { name: "Clearscope", description: "Ensuring semantic search optimization for AI-era rankings.", logo: "/images/techstack_logos/Clearscope-logo.jpg" },
                { name: "Contentsquare (formerly Hotjar)", description: "Analyzing User experience SEO and page interaction.", logo: "/images/techstack_logos/Contentsquare-logo.png" },
            ],
        },
        {
            id: "optimization",
            title: "Optimization",
            description: "Plugins and tools we use to fix each page",
            icon: SlidersHorizontal,
            technologies: [
                // Yoast-SEO-icon.png is yoast.com's own icon with real transparency
                // (30 Nov 2026); the old file had a grey checkerboard drawn into it.
                // The WordPress page still uses the old file.
                { name: "Yoast SEO", description: "WordPress SEO", logo: "/images/techstack_logos/Yoast-SEO-icon.png", link: "/services/web-design-development/wordpress-development-services" },
                { name: "Rank Math", description: "SEO Plugin", logo: "/images/techstack_logos/RankMath-logo.jpg" },
                { name: "Schema Pro", description: "Structured Data", logo: "/images/techstack_logos/Schema-Pro-logo.jpg" },
                { name: "TinyPNG", description: "Image Compression", logo: "/images/techstack_logos/Tinypng-logo.jpg" },
            ],
        },
        {
            id: "monitoring",
            title: "Monitoring",
            description: "Rankings, traffic and page speed over time",
            icon: Activity,
            technologies: [
                { name: "Google Search Console", description: "Performance Tracking", logo: "/images/organic_growth_and_seo/google-search-console-logo.webp", link: "/services/seo-services/technical-seo-services" },
                { name: "Google Analytics 4", description: "Traffic Analysis", logo: "/images/organic_growth_and_seo/google-analytics-logo.webp", link: "/services/performance-marketing" },
                { name: "PageSpeed Insights", description: "Speed Testing", logo: "/images/techstack_logos/PageSpeed-Insights-logo.svg" },
                { name: "GTmetrix", description: "Performance", logo: "/images/techstack_logos/Gtmetrix-logo.webp" },
            ],
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--background)", borderColor: "#555555" }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                {/* Header */}
                <div className="text-center mb-10 md:mb-12">
                    {/* Section pill (Technical SEO set, 30 Nov 2026): standard Tech Stack icon. */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${seoGreen}15`,
                            borderColor: `${seoGreen}40`,
                        }}
                    >
                        <Layers className="w-4 h-4" style={{ color: seoGreen }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-green-text)" }}>
                            Our Tech Stack
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Precision Tools for <span style={{ color: "var(--accent-green-text)" }}>Data-Backed Results</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        We leverage the industry&apos;s most advanced tools to conduct your <strong><Link href="/contact" className="hover:underline underline underline-offset-2">on-page SEO audit</Link></strong> and monitor performance in real-time.
                    </p>
                </div>

                {/* Category Tabs: no glow or grow, 1px border. The selected tab is
                    #166534 (white text 7.1:1); the others get a 50% green border on
                    hover. Icon-only 44x44 tabs on phones. */}
                <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
                    {categories.map((category, idx) => {
                        const Icon = category.icon;
                        const isActive = activeCategory === idx;

                        return (
                            <button
                                key={category.id}
                                type="button"
                                onClick={() => selectCategory(idx)}
                                aria-label={category.title}
                                aria-pressed={isActive}
                                className={`flex items-center justify-center min-h-11 min-w-11 sm:min-h-0 sm:min-w-0 gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-3 rounded-lg sm:rounded-xl font-medium text-xs sm:text-sm border transition duration-[400ms] ease-in-out motion-reduce:transition-none focus-visible:outline-none ${isActive
                                    ? "bg-[#166534] border-[#166534] text-white focus-visible:brightness-120"
                                    : "bg-[var(--card-bg)] border-[var(--border-color)] text-[var(--foreground)] hover:border-[#22C55E]/50 focus-visible:border-[#22C55E]/50"
                                    }`}
                            >
                                <Icon className="w-4 h-4" aria-hidden="true" />
                                <span className="hidden sm:inline">{category.title}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Active Category Content */}
                <div
                    className="rounded-2xl sm:rounded-3xl border p-4 sm:p-8 md:p-12"
                    style={{
                        backgroundColor: "var(--card-bg)",
                        borderColor: "var(--border-color)",
                    }}
                >
                    {/* Height eases between tabs. pt-1/-mt-1 leave room inside the clip
                        for the cards' 4px hover lift. */}
                    <div
                        ref={boxRef}
                        className="-mt-1 pt-1 overflow-hidden transition-[height] duration-[400ms] ease-in-out motion-reduce:transition-none"
                    >
                        <div>
                            {/* The open tab's name, centred above the cards at every size
                                (phones show icon-only tabs). Keyed on the tab so it fades
                                in with the cards. */}
                            <div
                                key={`name-${activeCategory}`}
                                className={`mb-4 sm:mb-6 text-center ${switched ? "tech-card-in" : ""}`}
                            >
                                <h3 className="text-base sm:text-lg font-semibold text-[var(--accent-green-text)]">
                                    {categories[activeCategory].title}
                                </h3>
                                <p className="mt-1 text-sm sm:text-base" style={{ color: "var(--secondary-text)" }}>
                                    {categories[activeCategory].description}
                                </p>
                            </div>
                            <div key={activeCategory} className={`grid sm:auto-rows-fr grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 ${categories[activeCategory].technologies.length % 3 === 0 ? "xl:grid-cols-3" : "2xl:grid-cols-4"}`}>
                                {categories[activeCategory].technologies.map((tech, idx) => (
                                    <div
                                        key={tech.name}
                                        className={`flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-[var(--border-color)] transition duration-200 ease-out hover:border-[#22C55E]/50 hover:-translate-y-1 motion-reduce:transition-colors motion-reduce:hover:translate-y-0 ${switched ? "tech-card-in" : ""}`}
                                        style={{
                                            backgroundColor: "var(--background)",
                                            animationDelay: switched ? `${idx * 40}ms` : undefined,
                                        }}
                                    >
                                        {/* Logo on a white tile (user, 30 Nov 2026: "all logos
                                            properly visible"). Brand logos are made for light
                                            backgrounds: on the dark card Screaming Frog's
                                            black frog and Ahrefs's dark text disappeared, and
                                            the white-backed JPGs showed as odd squares. */}
                                        {/* A card naming two tools ("Ahrefs & Semrush") gets a
                                            second tile of the same size: stacked below 1024px
                                            (side by side they left the text only 99px at 320
                                            and stretched the 640 row to 155px), side by side
                                            from 1024. */}
                                        <div className="flex flex-col lg:flex-row gap-1.5 flex-shrink-0">
                                            <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden bg-white border border-[var(--border-color)] p-1.5">
                                                <Image
                                                    src={tech.logo}
                                                    alt={tech.alt ?? tech.name}
                                                    width={36}
                                                    height={36}
                                                    className="object-contain w-full h-full"
                                                    style={tech.zoom ? { transform: `scale(${tech.zoom})` } : undefined}
                                                />
                                            </div>
                                            {tech.logo2 && (
                                                <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden bg-white border border-[var(--border-color)] p-1.5">
                                                    <Image
                                                        src={tech.logo2.src}
                                                        alt={tech.logo2.alt}
                                                        width={36}
                                                        height={36}
                                                        className="object-contain w-full h-full"
                                                    />
                                                </div>
                                            )}
                                        </div>

                                        {/* Text */}
                                        <div className="flex-1 min-w-0">
                                            {/* Names and descriptions wrap instead of
                                                truncating (descriptions here are full
                                                sentences). */}
                                            <p
                                                className="font-semibold leading-snug"
                                                style={{ color: "var(--accent-green-text)" }}
                                            >
                                                {tech.link ? (
                                                    <Link href={tech.link} className="hover:underline underline-offset-2">
                                                        {tech.name}
                                                    </Link>
                                                ) : (
                                                    tech.name
                                                )}
                                            </p>
                                            <p
                                                className="text-sm leading-snug"
                                                style={{ color: "var(--secondary-text)" }}
                                            >
                                                {tech.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <style jsx>{`
                    @keyframes techCardIn {
                        from { opacity: 0; transform: translateY(8px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                    .tech-card-in {
                        animation: techCardIn 400ms cubic-bezier(0.4, 0, 0.2, 1) both;
                    }
                    @media (prefers-reduced-motion: reduce) {
                        .tech-card-in { animation: none; }
                    }
                `}</style>
            </div>
        </section>
    );
}
