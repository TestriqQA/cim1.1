"use client";

import { ArrowRight, MapPin, SearchCheck } from "lucide-react";
import Link from "next/link";

export default function CTA() {
    // Local SEO Amber theme color
    const localAmber = "#F59E0B";

    return (
        <section className="py-16 md:py-20 relative overflow-hidden border-t" style={{ backgroundColor: "var(--background)", borderColor: "#555555" }}>
            {/* Background elements */}

            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div
                    className="relative rounded-3xl overflow-hidden border p-6 sm:p-8 md:p-12 text-center"
                    style={{
                        background: "linear-gradient(180deg, var(--background) 0%, var(--card-bg) 100%)",
                        borderColor: "var(--border-color)"
                    }}
                >
                    {/* Decorative map pins: desktop only (Technical SEO set, 30 Nov 2026).
                        Below 1024px they overlapped the pill and heading. */}
                    <div aria-hidden="true" className="hidden lg:block absolute top-10 left-10 opacity-5 animate-bounce delay-1000 duration-[3000ms]">
                        <MapPin className="w-16 h-16" style={{ color: localAmber }} />
                    </div>
                    <div aria-hidden="true" className="hidden lg:block absolute bottom-10 right-10 opacity-5 animate-bounce delay-500 duration-[4000ms]">
                        <MapPin className="w-24 h-24" style={{ color: localAmber }} />
                    </div>

                    {/* Section pill (Technical SEO set, 30 Nov 2026), worded from this
                        CTA's own offer ("Claim Your Free Local SEO Audit Now");
                        SearchCheck = an audit / inspection. */}
                    <div
                        className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: "var(--card-bg)",
                            borderColor: `${localAmber}40`,
                        }}
                    >
                        <SearchCheck className="w-4 h-4" style={{ color: "var(--accent-amber-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-amber-text)" }}>
                            Free Local SEO Audit
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight" style={{ color: "var(--foreground)" }}>
                        GET FOUND ON THE <br />
                        <span style={{ color: "var(--accent-amber-text)" }}>FIRST PAGE</span>
                    </h2>

                    <p className="text-base md:text-xl max-w-2xl mx-auto mb-8 md:mb-10" style={{ color: "var(--secondary-text)" }}>
                        Stop losing customers to <Link href="/services/seo-services/technical-seo-services" className="underline underline-offset-2 hover:text-[var(--accent-amber-text)] transition-colors">competitors</Link> who rank higher. 83% of local searches lead to in-store visits within 24 hours. If you&apos;re not in the top 3 Google Map Pack results, you&apos;re handing high-intent customers to competitors on a silver platter.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                        {/* Amber glow (boxShadow 0 4px 20px) and the hover shadow removed
                            (Technical SEO set, 30 Nov 2026). The slight grow on hover stays. */}
                        <Link
                            href="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-4 md:px-10 md:py-5 rounded-full font-bold text-sm sm:text-base md:text-lg text-white transition-all transform hover:scale-105"
                            style={{
                                backgroundColor: "#b45309",
                            }}
                        >
                            Claim Your Free Local SEO Audit Now
                            <ArrowRight className="w-5 h-5 md:w-6 md:h-6 ml-2 flex-shrink-0" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
