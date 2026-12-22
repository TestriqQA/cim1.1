"use client";

import { useId, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronDown, CircleHelp } from "lucide-react";

// Same behaviour as the shared FaqSection (one row open at a time, the first open on load; answers stay
// mounted in a 0fr/1fr grid row so their text ships in the HTML for the page's FAQPage schema; same
// button/panel ids and aria). Inlined only to restyle it like the rest of this page: page pill style,
// larger balanced H2, py-16 md:py-20 padding. The container width is unchanged (max-w-4xl).
const ACCENT = "var(--accent-youtube-text)";

const faqs: { q: ReactNode; a: ReactNode }[] = [
    {
        q: "How much do professional YouTube marketing services cost in 2026?",
        a: <><Link href="/services/social-media-marketing-services" className="text-[var(--accent-youtube-text)] underline underline-offset-2 hover:underline">YouTube marketing cost</Link> for small business starts at $1,500/month for basic management. Full-service YouTube ads management typically ranges from $5,000 to $25,000+ per month, depending on ad spend and content frequency. We offer tiered pricing to fit scalable growth.</>,
    },
    {
        q: "How long does it take to see ROI from YouTube marketing?",
        a: <>While YouTube ads management can drive local leads in 2-4 weeks, organic <Link href="/services/seo-services" className="text-[var(--accent-youtube-text)] underline underline-offset-2 hover:underline">YouTube SEO services</Link> typically take 3-6 months to build significant authority. However, once the &quot;algorithm flywheel&quot; starts, the ROI is compounding and long-term.</>,
    },
    {
        q: "What are the benefits of hiring a YouTube advertising agency?",
        a: <><Link href="/services/performance-marketing/youtube-ads" className="text-[var(--accent-youtube-text)] underline underline-offset-2 hover:underline">YouTube advertising agency</Link> provides expertise in creative testing, ad creative testing, and YouTube analytics and reporting that internal teams often lack. We ensure your budget isn&apos;t wasted on low-retention audiences, driving a higher ROAS on average.</>,
    },
    {
        q: "What is included in a full-service YouTube ads management package?",
        a: "Our packages include YouTube TrueView ads setup, YouTube bumper ads optimization, custom audience building, YouTube remarketing ads, monthly performance reports, and ongoing creative strategy consultations.",
    },
    {
        q: "How do I choose the best YouTube marketing service for my business?",
        a: <>Look for an agency with verified case studies, <Link href="/services/performance-marketing/google-ads" className="text-[var(--accent-youtube-text)] underline underline-offset-2 hover:underline">Google Ads</Link> certifications, and a deep understanding of the YouTube algorithm. At Cinute InfoMedia, we provide a transparent audit BEFORE you sign, ensuring we are the right fit for your tech stack and goals.</>,
    },
    {
        q: "Can you help with YouTube shorts marketing strategy for brands?",
        a: "Absolutely. YouTube shorts are critical for brand awareness in 2026. We help you create bite-sized, high-impact content that converts mobile viewers into long-term subscribers and customers.",
    },
];

const lineColor = "color-mix(in srgb, var(--border-color) 70%, transparent)";

export default function FAQ() {
    // The first question is open on load.
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const baseId = useId();

    return (
        <section className="py-16 md:py-20 scroll-mt-20" style={{ backgroundColor: "var(--card-bg)" }}>
            <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10 md:mb-12">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6"
                        style={{ backgroundColor: "rgba(255, 0, 0, 0.1)", borderColor: "rgba(255, 0, 0, 0.3)" }}
                    >
                        <CircleHelp className="w-4 h-4" style={{ color: ACCENT }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: ACCENT }}>FAQ</span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold" style={{ color: "var(--foreground)" }}>
                        Frequently Asked Questions
                    </h2>
                    <p className="mt-6 text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Answers to common questions about our YouTube marketing services, strategy, and results.
                    </p>
                </div>

                <div className="border-t" style={{ borderColor: lineColor }}>
                    {faqs.map((faq, i) => {
                        const open = openIndex === i;
                        const panelId = `${baseId}-faq-panel-${i}`;
                        const buttonId = `${baseId}-faq-button-${i}`;

                        return (
                            <div key={i} className="border-b" style={{ borderColor: lineColor }}>
                                <h3>
                                    <button
                                        id={buttonId}
                                        type="button"
                                        aria-expanded={open}
                                        aria-controls={panelId}
                                        onClick={() => setOpenIndex(open ? null : i)}
                                        className="w-full flex items-start justify-between gap-4 sm:gap-6 py-5 sm:py-6 md:py-7 text-left rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-(--rd-accent)"
                                    >
                                        <span
                                            className="text-base sm:text-lg md:text-xl font-bold leading-snug transition-colors duration-200"
                                            style={{ color: open ? ACCENT : "var(--foreground)" }}
                                        >
                                            {faq.q}
                                        </span>
                                        <ChevronDown
                                            aria-hidden="true"
                                            className={`w-5 h-5 mt-0.5 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                                            style={{ color: open ? ACCENT : "var(--secondary-text)" }}
                                        />
                                    </button>
                                </h3>

                                {/* 0fr -> 1fr animates the height and keeps the answer in the DOM while collapsed. */}
                                <div
                                    id={panelId}
                                    role="region"
                                    aria-labelledby={buttonId}
                                    className={`grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                                >
                                    <div className="overflow-hidden">
                                        <div
                                            className="pb-5 sm:pb-6 md:pb-7 pr-8 sm:pr-10 text-sm sm:text-base leading-relaxed"
                                            style={{ color: "var(--secondary-text)" }}
                                        >
                                            {faq.a}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
