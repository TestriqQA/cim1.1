"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Layers, Gauge, ScanSearch, Activity } from "lucide-react";

// Same layout as the Python & Django Tech Stack (user, 30 Nov 2026: "make the
// ui like image"): icon tabs, one bordered box with the open tab's name, and
// logo cards inside it. This page's purple replaces Python's blue, and its own
// tools and wording are unchanged. Each tab has 4 tools, so the cards sit 2x2
// (4 in a row from 1536px) instead of Python's 3 columns, which would leave one
// card alone on its row.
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

    // Technical SEO Purple theme color
    const techPurple = "#8B5CF6";

    // Tab icons: Gauge = performance (site-wide standard), ScanSearch =
    // crawling a site to index it, Activity = ongoing monitoring.
    const categories: {
        id: string;
        title: string;
        /** Short line under the tab name, like the Python page (user, 30 Nov 2026). */
        description: string;
        icon: typeof Gauge;
        /** zoom: CSS scale for a logo file with wide empty margins (Ahrefs). */
        technologies: { name: string; description: string; logo: string; link?: string; zoom?: number }[];
    }[] = [
        {
            id: "performance",
            title: "Performance",
            description: "Speed and Core Web Vitals testing",
            icon: Gauge,
            technologies: [
                { name: "Google PageSpeed", description: "Speed Testing", logo: "/images/techstack_logos/PageSpeed-Insights-logo.svg" },
                { name: "GTmetrix", description: "Performance", logo: "/images/techstack_logos/Gtmetrix-logo.webp" },
                { name: "Lighthouse", description: "Core Web Vitals", logo: "/images/techstack_logos/Lighthouse-logo.png" },
                // WebPageTest is now "Catchpoint | WebPageTest"; its own gauge logo
                // is retired, so the card uses Catchpoint's mark (from webpagetest.org,
                // 30 Nov 2026).
                { name: "WebPageTest", description: "Deep Analysis", logo: "/images/techstack_logos/Catchpoint-WebPageTest-logo.png" },
            ],
        },
        {
            id: "crawling",
            title: "Crawling & Indexing",
            description: "Site crawls and log analysis",
            icon: ScanSearch,
            technologies: [
                { name: "Screaming Frog", description: "Site Crawling", logo: "/images/organic_growth_and_seo/screaming-frog-logo.png" },
                { name: "Sitebulb", description: "Auditing", logo: "/images/techstack_logos/Sitebulb-logo.jpg" },
                // DeepCrawl rebranded as Lumar in 2022; logo from lumar.io (30 Nov 2026).
                { name: "Lumar", description: "Enterprise Crawl", logo: "/images/techstack_logos/Lumar-logo.png" },
                { name: "Botify", description: "Log Analysis", logo: "/images/techstack_logos/Botify-logo.png" },
            ],
        },
        {
            id: "monitoring",
            title: "Monitoring",
            description: "Index status and ongoing site audits",
            icon: Activity,
            technologies: [
                { name: "Google Search Console", description: "Index Status", logo: "/images/organic_growth_and_seo/google-search-console-logo.webp", link: "/services/performance-marketing" },
                { name: "Bing Webmaster", description: "Bing Indexing", logo: "/images/techstack_logos/Bing-Webmaster-logo.svg" },
                // The Ahrefs file is a small wordmark in a 512px square, so it is
                // zoomed to fill the tile. "Semrush" is the brand's current spelling.
                { name: "Ahrefs", description: "Technical Audits", logo: "/images/organic_growth_and_seo/Ahrefs-logo.png", zoom: 1.45 },
                { name: "Semrush", description: "Site Audit", logo: "/images/organic_growth_and_seo/semrush-logo.png" },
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
                    {/* Section pill (30 Nov 2026): standard Tech Stack icon. */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${techPurple}15`,
                            borderColor: `${techPurple}40`,
                        }}
                    >
                        <Layers className="w-4 h-4" style={{ color: techPurple }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-violet-text)" }}>
                            Our Tech Stack
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Precision Tools for <span style={{ color: "var(--accent-violet-text)" }}>Deep Technical Audits</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        We use the industry&apos;s most advanced tools to conduct your <Link href="/contact" className="underline underline-offset-2 hover:text-[var(--accent-violet-text)] transition-colors">technical SEO audit</Link> and monitor performance in real-time.
                    </p>
                </div>

                {/* Category Tabs: no glow or grow, 1px border. The selected tab is
                    #6d28d9 (white text 8.7:1); the others get a 50% purple border on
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
                                    ? "bg-[#6d28d9] border-[#6d28d9] text-white focus-visible:brightness-120"
                                    : "bg-[var(--card-bg)] border-[var(--border-color)] text-[var(--foreground)] hover:border-[#8B5CF6]/50 focus-visible:border-[#8B5CF6]/50"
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
                                <h3 className="text-base sm:text-lg font-semibold text-[var(--accent-violet-text)]">
                                    {categories[activeCategory].title}
                                </h3>
                                <p className="mt-1 text-sm sm:text-base" style={{ color: "var(--secondary-text)" }}>
                                    {categories[activeCategory].description}
                                </p>
                            </div>
                            <div key={activeCategory} className="grid sm:auto-rows-fr grid-cols-1 sm:grid-cols-2 2xl:grid-cols-4 gap-3 sm:gap-4">
                                {categories[activeCategory].technologies.map((tech, idx) => (
                                    <div
                                        key={tech.name}
                                        className={`flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-[var(--border-color)] transition duration-200 ease-out hover:border-[#8B5CF6]/50 hover:-translate-y-1 motion-reduce:transition-colors motion-reduce:hover:translate-y-0 ${switched ? "tech-card-in" : ""}`}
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
                                        <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden bg-white border border-[var(--border-color)] p-1.5">
                                            <Image
                                                src={tech.logo}
                                                alt={tech.name}
                                                width={36}
                                                height={36}
                                                className="object-contain w-full h-full"
                                                style={tech.zoom ? { transform: `scale(${tech.zoom})` } : undefined}
                                            />
                                        </div>

                                        {/* Text */}
                                        <div className="flex-1 min-w-0">
                                            {/* Names wrap instead of truncating, so
                                                "Google Search Console" stays whole in
                                                the narrow cards at 320 and 768. */}
                                            <p
                                                className="font-semibold leading-snug"
                                                style={{ color: "var(--accent-violet-text)" }}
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
                                                className="text-sm truncate"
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
