"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ClipboardCheck, Tags, Network, Braces, Link2, FileChartColumn, Workflow, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

// Our Process, layout C "progress track + detail" (Technical SEO set, 30 Nov 2026).
// Six numbered dots sit on one line; the line fills sky blue up to the chosen
// step and a panel below shows that step. All six panels stay in the HTML
// (only the chosen one is visible) and share one grid cell, so the panel is
// always as tall as the longest step and the page never jumps on a switch.
// Replaces the zig-zag timeline (pings, glows, floating icons, watermarks).
export default function Process() {
    // E-commerce SEO Light Blue theme color
    const commerceBlue = "#0EA5E9";
    // Filled dots use the dark sky #0369a1 (the page's button colour) so their
    // white numbers stay readable (5.9:1; white on #0EA5E9 would be 2.8:1).

    const [active, setActive] = useState(0);
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

    // short = the label under each dot, shortened from the step's own title.
    // Icons by meaning, matching the rest of the page (they were Search,
    // PenTool, Layout, Zap, Link2 and BarChart): audit = ClipboardCheck,
    // keywords = Tags, site architecture = Network, on-page & schema = Braces,
    // link building = Link2 (kept), reporting = FileChartColumn (30 Nov 2026).
    const steps = [
        {
            short: "Audit",
            icon: ClipboardCheck,
            title: "Comprehensive Technical Ecommerce SEO Audit",
            description: <>Deep crawl of your entire store using enterprise tools (Screaming Frog, Sitebulb, SEMrush) to identify indexing issues, orphan product pages, duplicate content, crawl budget wasters, broken links, and mobile usability errors. We analyze site architecture, internal linking structure, page speed metrics, and Core Web Vitals. Deliverable: 40+ page <Link href="/services/seo-services/technical-seo-services" className="underline underline-offset-2 hover:underline" style={{ color: "var(--accent-sky-text)" }}>audit report</Link> with prioritized fixes.</>,
        },
        {
            short: "Keywords",
            icon: Tags,
            title: "Keyword Research & Mapping",
            description: <>Exhaustive research into high-value transactional <Link href="/services/seo-services" className="underline underline-offset-2 hover:underline" style={{ color: "var(--accent-sky-text)" }}>keywords</Link> specific to your products. We analyze search volume, competition, buyer intent, and commercial value - then assign specific keywords to product pages, category pages, and blog content. Focus on ecommerce SEO ranking factors for 2026 including semantic search, featured snippets, and voice search optimization.</>,
        },
        {
            short: "Architecture",
            icon: Network,
            title: "Site Architecture & Internal Linking Optimization",
            description: <>Refining URL structure, breadcrumb navigation, and <Link href="/services/seo-services/link-building" className="underline underline-offset-2 hover:underline" style={{ color: "var(--accent-sky-text)" }}>internal linking</Link> to pass authority to your highest-converting products. We create topic clusters, implement hub-and-spoke linking, fix orphan pages, and optimize faceted navigation SEO to prevent indexing issues while maintaining user experience.</>,
        },
        {
            short: "On-Page",
            icon: Braces,
            title: "On-Page Optimization & Schema Implementation",
            description: "Enhancing every product page with optimized titles (50-60 chars with primary keywords), meta descriptions (150-155 chars with CTR hooks), H1/H2 headers, and unique product descriptions (300+ words). Implement comprehensive schema markup for ecommerce products including Product, Offer, Review, AggregateRating, and Breadcrumb markup for maximum SERP visibility.",
        },
        {
            short: "Links",
            icon: Link2,
            title: "Ecommerce Link Building & Authority Services",
            description: <>Building high-quality backlinks from relevant industry niches, trade publications, and authoritative blogs. Strategies include digital PR, product reviews, influencer outreach, broken link building, and resource page placements. Focus on editorial links that boost domain authority and drive referral traffic. Perfect for ecommerce <Link href="/services/seo-services/link-building" className="underline underline-offset-2 hover:underline" style={{ color: "var(--accent-sky-text)" }}>link building</Link> and authority services needs.</>,
        },
        {
            short: "Reporting",
            icon: FileChartColumn,
            title: "Revenue Reporting & Monthly Ecommerce SEO Maintenance",
            description: <>Tracking rankings, organic traffic, conversion rates, and most importantly - revenue generated from organic search. Monthly reports show keyword movements, technical health scores, backlink growth, and <Link href="/services/performance-marketing" className="underline underline-offset-2 hover:underline" style={{ color: "var(--accent-sky-text)" }}>ROI</Link>. Ecommerce SEO maintenance and monthly reporting includes ongoing optimization, content updates, and algorithm response.</>,
        },
    ];
    const last = steps.length - 1;
    const num = (idx: number) => String(idx + 1).padStart(2, "0");

    const select = (idx: number, focus = false) => {
        const next = Math.max(0, Math.min(last, idx));
        setActive(next);
        if (focus) tabRefs.current[next]?.focus();
    };

    // Tab-list keys: arrows move one step, Home/End jump to the ends.
    const onTrackKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        const target: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: last };
        if (!(e.key in target)) return;
        e.preventDefault();
        select(target[e.key], true);
    };

    return (
        <section
            id="process"
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--background)", borderColor: "#555555" }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div className="text-center mb-10 md:mb-12">
                    {/* Section pill (Technical SEO set, 30 Nov 2026): standard Process icon. */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${commerceBlue}15`,
                            borderColor: `${commerceBlue}40`,
                        }}
                    >
                        <Workflow className="w-4 h-4" style={{ color: "var(--accent-sky-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-sky-text)" }}>
                            Our Process
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Our Ecommerce SEO <span style={{ color: "var(--accent-sky-text)" }}>Playbook</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        A rigorous, data-driven process designed to scale your store revenue through organic search. We optimize thousands of product pages and implement our ecommerce SEO strategy combining mobile-first ecommerce SEO, Core Web Vitals optimization, and semantic search for online shopping to dominate 2026 rankings.
                    </p>
                </div>

                {/* Track: the grey line runs from the first dot's centre to the last
                    (1/12 in from each side of a 6-column grid); the sky fill grows
                    to the chosen step. Dots are opaque, so the line stops at them. */}
                <div className="relative mb-8 md:mb-10">
                    <div
                        aria-hidden="true"
                        className="absolute left-[calc(100%/12)] right-[calc(100%/12)] top-[18px] sm:top-6 h-0.5 -translate-y-1/2 rounded-full"
                        style={{ backgroundColor: "var(--border-color)" }}
                    >
                        <div
                            className="h-full rounded-full transition-[width] duration-500 ease-out motion-reduce:transition-none"
                            style={{ width: `${(active / last) * 100}%`, backgroundColor: commerceBlue }}
                        />
                    </div>

                    <div
                        role="tablist"
                        aria-label="Ecommerce SEO process steps"
                        onKeyDown={onTrackKeyDown}
                        className="relative grid grid-cols-6"
                    >
                        {steps.map((step, idx) => {
                            const isCurrent = idx === active;
                            const isDone = idx < active;
                            return (
                                <button
                                    key={idx}
                                    ref={(el) => {
                                        tabRefs.current[idx] = el;
                                    }}
                                    type="button"
                                    role="tab"
                                    id={`process-tab-${idx}`}
                                    aria-selected={isCurrent}
                                    aria-controls={`process-panel-${idx}`}
                                    aria-label={`Step ${num(idx)}: ${step.short}`}
                                    tabIndex={isCurrent ? 0 : -1}
                                    onClick={() => select(idx)}
                                    className="group flex flex-col items-center gap-2 sm:gap-3 px-1 focus-visible:outline-none"
                                >
                                    {/* Passed steps: solid dark sky. Current: sky ring on a
                                        soft tint. Ahead: grey ring, sky on hover. */}
                                    <span
                                        className={`w-9 h-9 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center text-xs sm:text-sm font-bold transition-colors duration-300 motion-reduce:transition-none group-focus-visible:ring-2 group-focus-visible:ring-[#0EA5E9] group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[var(--background)] ${isDone
                                            ? "bg-[#0369a1] border-[#0369a1] text-white"
                                            : isCurrent
                                                ? "bg-[color-mix(in_srgb,#0EA5E9_10%,var(--background))] border-[#0EA5E9] text-[var(--accent-sky-text)]"
                                                : "bg-[var(--background)] border-[var(--border-color)] text-[var(--secondary-text)] group-hover:border-[#0EA5E9]/60"
                                            }`}
                                    >
                                        {num(idx)}
                                    </span>
                                    <span
                                        className={`hidden sm:block text-xs md:text-sm text-center leading-tight transition-colors duration-300 motion-reduce:transition-none ${isCurrent
                                            ? "font-semibold text-[var(--foreground)]"
                                            : "font-medium text-[var(--secondary-text)] group-hover:text-[var(--foreground)]"
                                            }`}
                                    >
                                        {step.short}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Detail panels, stacked in one grid cell. */}
                <div className="grid">
                    {steps.map((step, idx) => {
                        const Icon = step.icon;
                        const isCurrent = idx === active;
                        return (
                            <div
                                key={idx}
                                role="tabpanel"
                                id={`process-panel-${idx}`}
                                aria-labelledby={`process-tab-${idx}`}
                                className={`[grid-area:1/1] flex flex-col rounded-3xl border p-6 md:p-10 transition-opacity duration-300 motion-reduce:transition-none ${isCurrent ? "opacity-100 visible" : "opacity-0 invisible"}`}
                                style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--border-color)" }}
                            >
                                <div className="flex flex-col sm:flex-row gap-5 sm:gap-8 sm:items-start flex-1">
                                    <div
                                        className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                                        style={{ backgroundColor: `${commerceBlue}20` }}
                                    >
                                        <Icon aria-hidden="true" className="w-7 h-7 sm:w-8 sm:h-8" style={{ color: "var(--accent-sky-text)" }} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold mb-2" style={{ color: "var(--accent-sky-text)" }}>
                                            Step {num(idx)} of {num(last)}
                                        </p>
                                        <h3 className="text-2xl md:text-3xl font-bold mb-3" style={{ color: "var(--foreground)" }}>
                                            {step.title}
                                        </h3>
                                        <p className="text-base md:text-lg leading-relaxed max-w-3xl" style={{ color: "var(--secondary-text)" }}>
                                            {step.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Back / Next, named after the neighbouring steps. The
                                    unused one at either end keeps its space (invisible). */}
                                <div className="mt-6 md:mt-8 pt-5 border-t flex items-center justify-between gap-3" style={{ borderColor: "var(--border-color)" }}>
                                    <button
                                        type="button"
                                        onClick={() => select(idx - 1)}
                                        aria-label={idx > 0 ? `Previous step: ${steps[idx - 1].short}` : undefined}
                                        tabIndex={isCurrent && idx > 0 ? 0 : -1}
                                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-sm font-medium whitespace-nowrap border-[var(--border-color)] text-[var(--foreground)] transition-colors duration-300 motion-reduce:transition-none hover:border-[#0EA5E9]/60 focus-visible:outline-none focus-visible:border-[#0EA5E9] ${idx === 0 ? "invisible" : ""}`}
                                    >
                                        <ChevronLeft className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                                        {/* Phones show "Back"/"Next"; step names from 640px.
                                            The aria-label always carries the step name. */}
                                        <span className="sm:hidden">Back</span>
                                        <span className="hidden sm:inline">{idx > 0 ? steps[idx - 1].short : steps[0].short}</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => select(idx + 1)}
                                        aria-label={idx < last ? `Next step: ${steps[idx + 1].short}` : undefined}
                                        tabIndex={isCurrent && idx < last ? 0 : -1}
                                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-sm font-medium whitespace-nowrap border-[var(--border-color)] text-[var(--foreground)] transition-colors duration-300 motion-reduce:transition-none hover:border-[#0EA5E9]/60 focus-visible:outline-none focus-visible:border-[#0EA5E9] ${idx === last ? "invisible" : ""}`}
                                    >
                                        <span className="sm:hidden">Next</span>
                                        <span className="hidden sm:inline">{idx < last ? steps[idx + 1].short : steps[last].short}</span>
                                        <ChevronRight className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
