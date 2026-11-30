"use client";

import { ArrowRight, Settings, SearchCheck } from "lucide-react";
import Link from "next/link";

export default function CTA() {
    // Technical SEO Purple theme color
    const techPurple = "#8B5CF6";

    return (
        <section className="py-16 md:py-20 relative overflow-hidden border-t" style={{ backgroundColor: "var(--background)", borderColor: "#555555" }}>
            {/* Background Gradient */}
            <div
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gray-500 to-transparent opacity-50"
            />

            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div
                    className="relative rounded-3xl overflow-hidden border p-6 sm:p-8 md:p-12 text-center"
                    style={{
                        background: "linear-gradient(135deg, var(--card-bg) 0%, var(--background) 100%)",
                        borderColor: "var(--border-color)"
                    }}
                >
                    {/* Decorative gear icons: desktop only (user, 30 Nov 2026). Below
                        1024px they overlapped the pill, heading and stats. */}
                    <div aria-hidden="true" className="hidden lg:block absolute top-8 left-8 opacity-5">
                        <Settings className="w-24 h-24" style={{ color: techPurple }} />
                    </div>
                    <div aria-hidden="true" className="hidden lg:block absolute bottom-8 right-8 opacity-5">
                        <Settings className="w-32 h-32" style={{ color: techPurple }} />
                    </div>

                    {/* Section pill (30 Nov 2026), worded from this CTA's own
                        offer ("Get a Free Audit" / "Get Free Technical Audit
                        Today"); SearchCheck = an audit / inspection. */}
                    <div
                        className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${techPurple}15`,
                            borderColor: `${techPurple}40`,
                        }}
                    >
                        <SearchCheck className="w-4 h-4" style={{ color: techPurple }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-violet-text)" }}>
                            Free Technical Audit
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight" style={{ color: "var(--foreground)" }}>
                        {/* Non-breaking space keeps "Traffic to" together, so phones never
                            leave "to" alone on its own line (30 Nov 2026). */}
                        Stop Losing Traffic{" "}to <br />
                        <span style={{ color: "var(--accent-violet-text)" }}>Technical Errors. Get a Free Audit.</span>
                    </h2>

                    <p className="text-base md:text-xl max-w-2xl mx-auto mb-8 md:mb-10" style={{ color: "var(--secondary-text)" }}>
                        Is your website ready for the 2026 search algorithm? Our <Link href="/about" className="underline underline-offset-2 hover:text-[var(--accent-violet-text)] transition-colors">Technical SEO agency</Link> will uncover hidden bugs and provide a clear roadmap to top rankings.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                        {/* Purple glow (boxShadow 0 4px 20px) and the hover shadow
                            removed (user, 30 Nov 2026). The slight grow on hover stays. */}
                        <Link
                            href="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-4 md:px-10 md:py-5 rounded-full font-bold text-sm sm:text-base md:text-lg text-white transition-all transform hover:scale-105"
                            style={{
                                backgroundColor: "#6d28d9",
                            }}
                        >
                            Get Free Technical Audit Today
                            <ArrowRight className="w-5 h-5 md:w-6 md:h-6 ml-2 flex-shrink-0" />
                        </Link>
                    </div>

                    {/* Stats strip (small-screen pass, 30 Nov 2026): stacked on phones
                        with smaller labels so each fits one line; three equal columns
                        from 640px (the old flex-wrap gave a 2 + 1 split from 640 to
                        1023); kept together in the centre on wide screens. */}
                    <div className="mt-10 md:mt-12 pt-8 border-t grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto" style={{ borderColor: "var(--border-color)" }}>
                        <div className="text-center">
                            <p className="text-xl lg:text-2xl font-bold" style={{ color: "var(--foreground)" }}>200+</p>
                            <p className="text-xs sm:text-sm uppercase tracking-wider sm:tracking-widest" style={{ color: "var(--secondary-text)" }}>Performance Checkpoints</p>
                        </div>
                        <div className="text-center">
                            <p className="text-xl lg:text-2xl font-bold" style={{ color: "var(--foreground)" }}>48-Hour</p>
                            <p className="text-xs sm:text-sm uppercase tracking-wider sm:tracking-widest" style={{ color: "var(--secondary-text)" }}>Delivery of Findings</p>
                        </div>
                        <div className="text-center">
                            <p className="text-xl lg:text-2xl font-bold" style={{ color: "var(--foreground)" }}>Zero-Obligation</p>
                            <p className="text-xs sm:text-sm uppercase tracking-wider sm:tracking-widest" style={{ color: "var(--secondary-text)" }}>Consultation</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
