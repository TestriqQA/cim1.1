"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ClipboardCheck, Store, Braces, Contact, Star, FileChartColumn, Workflow, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import Link from "next/link";

// Our Process, layout C "progress track + detail" (Technical SEO set, 30 Nov 2026).
// Six numbered dots sit on one line; the line fills amber up to the chosen
// step and a panel below shows that step. All six panels stay in the HTML
// (only the chosen one is visible) and share one grid cell, so the panel is
// always as tall as the longest step and the page never jumps on a switch.
export default function Process() {
    // Local SEO Amber theme color
    const localAmber = "#F59E0B";
    // Filled dots use the dark amber #b45309 so their white numbers stay
    // readable (5.0:1; white on the bright #F59E0B would be 2.1:1).

    const [active, setActive] = useState(0);
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

    // short = the label under each dot, shortened from the step's own title.
    // Icons by meaning, matching the rest of the page: audit = ClipboardCheck,
    // Google Business Profile = Store, schema = Braces, citations / NAP =
    // Contact, reviews = Star, reporting = FileChartColumn (30 Nov 2026).
    const steps = [
        {
            short: "Audit",
            icon: ClipboardCheck,
            title: "Local Presence Audit & Competitor Analysis",
            description: <><Link href="/services/seo-services" className="underline underline-offset-2 hover:underline">Audit & Competitor Analysis</Link>: Current Google Map Pack rankings for your primary keywords, NAP consistency across top 50 citation sources, review count/rating vs. top 3 competitors, GBP completeness score, website technical SEO for mobile and local schema. Deliverable: 25-page audit report with actionable recommendations.</>,
        },
        {
            short: "Profile",
            icon: Store,
            title: "Google Business Profile Optimization",
            description: "Complete setup & enhancement: Claim/verify GBP listing, select primary + 9 secondary categories based on search volume, upload 20+ geotagged photos, add all attributes. Timeline: 7-10 business days for full optimization.",
        },
        {
            short: "On-Page",
            icon: Braces,
            title: "On-Page Localization & Schema Implementation",
            description: <><Link href="/services/seo-services/technical-seo-services" className="underline underline-offset-2 hover:text-[var(--accent-green-text)] transition-colors">Technical on-site work</Link>: Install LocalBusiness schema with exact coordinates, create <Link href="/services/web-design-development/landing-pages" className="underline underline-offset-2 hover:text-[var(--accent-violet-text)] transition-colors">location-specific landing pages</Link>, optimize title tags with city + service keywords. SEO Impact: a measurable increase in geo-modified keyword rankings within 30 days.</>,
        },
        {
            short: "Citations",
            icon: Contact,
            title: "Citation Building & Data Cleanup",
            description: <><Link href="/services/seo-services/link-building" className="underline underline-offset-2 hover:text-[var(--brand-blue-text)] transition-colors">Building your digital footprint</Link>: Submit to 50+ high-authority directories, fix existing NAP inconsistencies, remove duplicate listings causing rank suppression. Result: Consistent NAP across your citation sources within 45 days.</>,
        },
        {
            short: "Reviews",
            icon: Star,
            title: "Reputation Strategy & Review Generation",
            description: "Systematic 5-star growth: Set up automated post-service review requests (SMS/email), create branded review landing pages, respond to 100% of reviews within 24 hours. Average Outcome: 10-15 new Google reviews per month (above the industry average).",
        },
        {
            short: "Reporting",
            icon: FileChartColumn,
            title: "Monthly Reporting & Continuous Optimization",
            description: "Transparent ROI tracking: Google Map Pack ranking changes (weekly monitoring), GBP insights (calls, direction requests, website clicks), call tracking data, review growth & sentiment analysis. Reporting Cadence: Detailed monthly reports + weekly updates.",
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
                    {/* Section pill (30 Nov 2026): standard Process icon. */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${localAmber}15`,
                            borderColor: `${localAmber}40`,
                        }}
                    >
                        <Workflow className="w-4 h-4" style={{ color: localAmber }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-amber-text)" }}>
                            Our Process
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Our Local <span style={{ color: "var(--accent-amber-text)" }}>SEO Process</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        A battle-tested 6-step framework proven across 50+ directories to put your business on the map (literally). We make you visible to ready-to-buy customers actively looking for your services.
                    </p>
                </div>

                {/* Track: the grey line runs from the first dot's centre to the last
                    (1/12 in from each side of a 6-column grid); the amber fill grows
                    to the chosen step. Dots are opaque, so the line stops at them. */}
                <div className="relative mb-8 md:mb-10">
                    <div
                        aria-hidden="true"
                        className="absolute left-[calc(100%/12)] right-[calc(100%/12)] top-[18px] sm:top-6 h-0.5 -translate-y-1/2 rounded-full"
                        style={{ backgroundColor: "var(--border-color)" }}
                    >
                        <div
                            className="h-full rounded-full transition-[width] duration-500 ease-out motion-reduce:transition-none"
                            style={{ width: `${(active / last) * 100}%`, backgroundColor: localAmber }}
                        />
                    </div>

                    <div
                        role="tablist"
                        aria-label="Local SEO process steps"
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
                                    {/* Passed steps: solid purple. Current: purple ring on
                                        a soft tint. Ahead: grey ring, purple on hover. */}
                                    <span
                                        className={`w-9 h-9 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center text-xs sm:text-sm font-bold transition-colors duration-300 motion-reduce:transition-none group-focus-visible:ring-2 group-focus-visible:ring-[#F59E0B] group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[var(--background)] ${isDone
                                            ? "bg-[#b45309] border-[#b45309] text-white"
                                            : isCurrent
                                                ? "bg-[color-mix(in_srgb,#F59E0B_18%,var(--background))] border-[#F59E0B] text-[var(--accent-amber-text)]"
                                                : "bg-[var(--background)] border-[var(--border-color)] text-[var(--secondary-text)] group-hover:border-[#F59E0B]/60"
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
                                        style={{ backgroundColor: `${localAmber}20` }}
                                    >
                                        <Icon aria-hidden="true" className="w-7 h-7 sm:w-8 sm:h-8" style={{ color: localAmber }} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold mb-2" style={{ color: "var(--accent-amber-text)" }}>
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
                                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-sm font-medium whitespace-nowrap border-[var(--border-color)] text-[var(--foreground)] transition-colors duration-300 motion-reduce:transition-none hover:border-[#F59E0B]/60 focus-visible:outline-none focus-visible:border-[#F59E0B] ${idx === 0 ? "invisible" : ""}`}
                                    >
                                        <ChevronLeft className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                                        {/* Phones show "Back"/"Next" (step names like "Crawl &
                                            Index" wrapped to 2 lines at 320); names from 640px.
                                            The aria-label always carries the step name. */}
                                        <span className="sm:hidden">Back</span>
                                        <span className="hidden sm:inline">{idx > 0 ? steps[idx - 1].short : steps[0].short}</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => select(idx + 1)}
                                        aria-label={idx < last ? `Next step: ${steps[idx + 1].short}` : undefined}
                                        tabIndex={isCurrent && idx < last ? 0 : -1}
                                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-sm font-medium whitespace-nowrap border-[var(--border-color)] text-[var(--foreground)] transition-colors duration-300 motion-reduce:transition-none hover:border-[#F59E0B]/60 focus-visible:outline-none focus-visible:border-[#F59E0B] ${idx === last ? "invisible" : ""}`}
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

                {/* The page's own closing link, kept (its old glow-free pill style). */}
                <div className="text-center mt-10 md:mt-12">
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-full border-2 transition-transform duration-300 hover:scale-105"
                        style={{
                            borderColor: localAmber,
                            backgroundColor: `${localAmber}10`,
                        }}
                    >
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-amber-text)" }}>
                            Ready to Dominate Your Local Market? Get Started
                        </span>
                        <ArrowRight className="w-5 h-5 flex-shrink-0" style={{ color: "var(--accent-amber-text)" }} />
                    </Link>
                </div>
            </div>

        </section>
    );
}
