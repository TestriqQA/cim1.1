"use client";

import { useId, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronDown, CircleHelp } from "lucide-react";

// Same behaviour as the shared FaqSection (one row open at a time, the first open on load; answers stay
// mounted in a 0fr/1fr grid row so their text is always in the HTML for the page's FAQPage schema), restyled
// to this page: LinkedIn pill, larger heading, py-16 md:py-20. The width and side padding are FaqSection's.
const faqs: { q: string; a: ReactNode }[] = [
    {
        q: "How much do LinkedIn marketing services cost in 2026?",
        a: <><Link href="/services/social-media-marketing-services" className="hover:underline underline underline-offset-2 text-[var(--accent-linkedin-text)]">LinkedIn marketing cost</Link> for small business typically ranges from $1,500 to $5,000+ per month for management, depending on ad spend and complexity. We offer tiered packages to ensure ROI at every level.</>,
    },
    {
        q: "What are the benefits of hiring a LinkedIn advertising agency?",
        a: "An expert B2B LinkedIn marketing agency provides deep targeting expertise, access to beta features, and advanced LinkedIn ads management that reduces CPL by up to 40% compared to in-house efforts.",
    },
    {
        q: "How do I generate B2B leads on LinkedIn?",
        a: <>We utilize a mix of <Link href="/services/performance-marketing/linkedin-ads" className="hover:underline underline underline-offset-2 text-[var(--accent-linkedin-text)]">LinkedIn lead generation services</Link>, including Lead Gen Forms, LinkedIn ABM (Account Based Marketing), and high-value lead magnet creation services to capture high-intent data.</>,
    },
    {
        q: "What is included in LinkedIn ads management services?",
        a: "Our service includes strategy, ad creative, LinkedIn sponsored content management, technical setup (Insight Tag), A/B testing, and comprehensive ROI tracking.",
    },
    {
        q: "How long does it take to see results from LinkedIn marketing?",
        a: "While brand awareness is immediate, high-quality B2B lead generation typically sees optimal scaling after 30-60 days of data-driven optimization.",
    },
];

export default function FAQ() {
    // The first question is open on load.
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const baseId = useId();

    return (
        <section className="py-16 md:py-20 scroll-mt-20" style={{ backgroundColor: "var(--background)" }}>
            <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10 md:mb-12">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6"
                        style={{ backgroundColor: "rgba(10, 102, 194, 0.1)", borderColor: "rgba(10, 102, 194, 0.3)" }}
                    >
                        <CircleHelp className="w-4 h-4" style={{ color: "var(--accent-linkedin-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-linkedin-text)" }}>FAQ</span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Frequently Asked{" "}
                        <span style={{ color: "var(--accent-linkedin-text)" }}>Questions</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Answers to common questions about our LinkedIn marketing services, strategy, and results for 2026.
                    </p>
                </div>

                <div className="border-t" style={{ borderColor: "var(--border-color)" }}>
                    {faqs.map((faq, i) => {
                        const open = openIndex === i;
                        const panelId = `${baseId}-faq-panel-${i}`;
                        const buttonId = `${baseId}-faq-button-${i}`;

                        return (
                            <div key={faq.q} className="border-b" style={{ borderColor: "var(--border-color)" }}>
                                <h3>
                                    <button
                                        id={buttonId}
                                        type="button"
                                        aria-expanded={open}
                                        aria-controls={panelId}
                                        onClick={() => setOpenIndex(open ? null : i)}
                                        className="w-full flex items-start justify-between gap-4 sm:gap-6 py-5 sm:py-6 text-left rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-(--rd-brand-text)"
                                    >
                                        <span
                                            className="text-base sm:text-lg md:text-xl font-bold leading-snug transition-colors duration-200"
                                            style={{ color: open ? "var(--accent-linkedin-text)" : "var(--foreground)" }}
                                        >
                                            {faq.q}
                                        </span>
                                        <ChevronDown
                                            aria-hidden="true"
                                            className={`w-5 h-5 mt-0.5 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                                            style={{ color: open ? "var(--accent-linkedin-text)" : "var(--secondary-text)" }}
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
                                            className="pb-5 sm:pb-6 pr-8 sm:pr-10 text-sm sm:text-base leading-relaxed"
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
