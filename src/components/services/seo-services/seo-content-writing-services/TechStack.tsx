"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { Layers, PenLine, SlidersHorizontal, Blocks } from "lucide-react";

// Same layout as the Technical, On-Page and Local SEO Tech Stacks (Technical SEO
// set, 1 Dec 2026): icon tabs, one bordered box with the open tab's name and a
// short line, and logo cards on white tiles. This page's emerald replaces the
// amber; its own tools, heading and intro are unchanged. Each tab has 4 tools
// (2 then 4 across from 1536), so no card is ever alone.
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

    // Content SEO Emerald theme color
    const contentEmerald = "#10b981";

    // Tab icons, matching the rest of the page: writing = PenLine (as on Our
    // Service and Process), optimization = SlidersHorizontal, CMS = Blocks.
    const categories: {
        id: string;
        title: string;
        /** Short line under the tab name (approved pattern, Technical SEO). */
        description: string;
        icon: typeof Layers;
        /** logo is optional: a tool without a logo file shows its first letter.
            zoom: CSS scale for a logo file with wide empty margins (Ahrefs). */
        technologies: { name: string; description: string; logo?: string; zoom?: number }[];
    }[] = [
        {
            id: "creation",
            title: "Content Creation",
            description: "Writing, editing and visuals for every piece",
            icon: PenLine,
            technologies: [
                { name: "Grammarly Business", description: "Professional Tone", logo: "/images/techstack_logos/Grammarly-logo.jpg" },
                // "Hemmingway" -> "Hemingway" (the app's spelling). It showed the
                // Markdown logo, a different product, so it gets the letter fallback.
                { name: "Hemingway", description: "Readability Score" },
                // OpenAI-icon.png and Jira-icon.svg are the current marks from openai.com and
                // atlassian.com (1 Dec 2026, downloaded with the user's OK); the Jira SVG is
                // cropped to its blue tile. The old files stay for other pages.
                { name: "Custom AI", description: "Brief Generation", logo: "/images/techstack_logos/OpenAI-icon.png" },
                { name: "Canva", description: "Visual Content", logo: "/images/brand-identity-design-logos/canva-logo.png" },
            ],
        },
        {
            id: "optimization",
            title: "SEO Optimization",
            description: "Keyword research, gap analysis and content scoring",
            icon: SlidersHorizontal,
            technologies: [
                // Surfer SEO is now "Surfer" (surfer.ai) and Semrush's current mark
                // is the purple flame: the approved files from On-Page SEO (30 Nov 2026).
                { name: "Surfer", description: "Content Audit", logo: "/images/techstack_logos/Surfer-logo.png" },
                { name: "Clearscope", description: "Semantic Depth", logo: "/images/techstack_logos/Clearscope-logo.jpg" },
                { name: "Semrush", description: "KW Research", logo: "/images/techstack_logos/Semrush-icon.png" },
                // The Ahrefs file is a small wordmark in a 512px square, so it is
                // zoomed to fill the tile (as on On-Page SEO).
                { name: "Ahrefs", description: "Gap Analysis", logo: "/images/organic_growth_and_seo/Ahrefs-logo.png", zoom: 1.45 },
            ],
        },
        {
            id: "management",
            title: "CMS & Management",
            description: "Publishing, planning and team workflow",
            icon: Blocks,
            technologies: [
                { name: "WordPress", description: "CMS Delivery", logo: "/images/techstack_logos/wordpress-logo-hero1.png" },
                { name: "HubSpot", description: "B2B Marketing", logo: "/images/ai_automation_logos/hubspot-logo.png" },
                { name: "Notion", description: "Content Calendar", logo: "/images/techstack_logos/Notion-logo.png" },
                { name: "Jira", description: "Async Workflow", logo: "/images/techstack_logos/Jira-icon.svg" },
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
                    {/* Section pill (Technical SEO set, 1 Dec 2026): standard Tech Stack icon. */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${contentEmerald}15`,
                            borderColor: `${contentEmerald}40`,
                        }}
                    >
                        <Layers className="w-4 h-4" style={{ color: "var(--accent-green-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-green-text)" }}>
                            Our Tech Stack
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Content <span style={{ color: "var(--accent-green-text)" }}>Tech Stack</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        The tools we use to craft, optimize, and manage high-quality content.
                    </p>
                </div>

                {/* Category Tabs: no glow or grow, 1px border. The selected tab is
                    #15803d (the page's button green, white text 5.0:1); the others get
                    a 50% emerald border on hover. Icon-only 44x44 tabs on phones. */}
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
                                    ? "bg-[#15803d] border-[#15803d] text-white focus-visible:brightness-120"
                                    : "bg-[var(--card-bg)] border-[var(--border-color)] text-[var(--foreground)] hover:border-[#10b981]/50 focus-visible:border-[#10b981]/50"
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
                                        className={`flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-[var(--border-color)] transition duration-200 ease-out hover:border-[#10b981]/50 hover:-translate-y-1 motion-reduce:transition-colors motion-reduce:hover:translate-y-0 ${switched ? "tech-card-in" : ""}`}
                                        style={{
                                            backgroundColor: "var(--background)",
                                            animationDelay: switched ? `${idx * 40}ms` : undefined,
                                        }}
                                    >
                                        {/* Logo on a white tile: brand logos are made for light
                                            backgrounds and vanish or show as odd squares on the
                                            dark card. */}
                                        <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden bg-white border border-[var(--border-color)] p-1.5">
                                            {tech.logo ? (
                                                <Image
                                                    src={tech.logo}
                                                    alt={tech.name}
                                                    width={36}
                                                    height={36}
                                                    className="object-contain w-full h-full"
                                                    style={tech.zoom ? { transform: `scale(${tech.zoom})` } : undefined}
                                                />
                                            ) : (
                                                // Fallback for a tool without a logo file: its first letter.
                                                <span aria-hidden="true" className="font-bold text-xl text-[#15803d]">
                                                    {tech.name.charAt(0)}
                                                </span>
                                            )}
                                        </div>

                                        {/* Text: names and descriptions wrap instead of truncating. */}
                                        <div className="flex-1 min-w-0">
                                            <p
                                                className="font-semibold leading-snug"
                                                style={{ color: "var(--accent-green-text)" }}
                                            >
                                                {tech.name}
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
