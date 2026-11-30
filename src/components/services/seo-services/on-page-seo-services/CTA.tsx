"use client";

import { ArrowRight, FileText, SearchCheck } from "lucide-react";
import Link from "next/link";

export default function CTA() {
    // SEO Green theme color
    const seoGreen = "#22C55E";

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
                    {/* Decorative icons: desktop only (Technical SEO set, 30 Nov 2026);
                        below 1024px they overlapped the heading and stats. */}
                    <div aria-hidden="true" className="hidden lg:block absolute top-8 left-8 opacity-5">
                        <FileText className="w-24 h-24" style={{ color: seoGreen }} />
                    </div>
                    <div aria-hidden="true" className="hidden lg:block absolute bottom-8 right-8 opacity-5">
                        <FileText className="w-32 h-32" style={{ color: seoGreen }} />
                    </div>

                    {/* Section pill, worded from this CTA's own offer ("Free On-Page
                        SEO Audit"); SearchCheck = an audit (Technical SEO set). */}
                    <div
                        className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${seoGreen}15`,
                            borderColor: `${seoGreen}40`,
                        }}
                    >
                        <SearchCheck className="w-4 h-4" style={{ color: seoGreen }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-green-text)" }}>
                            Free On-Page SEO Audit
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight" style={{ color: "var(--foreground)" }}>
                        {/* Non-breaking space keeps "with a" together, so phones never
                            leave "a" alone on its own line (30 Nov 2026). */}
                        Stop Guessing. Start Growing with{" "}a <br />
                        <span style={{ color: "var(--accent-green-text)" }}>
                            <Link href="/contact" className="hover:underline">Free On-Page SEO Audit.</Link>
                        </span>
                    </h2>

                    <p className="text-base md:text-xl max-w-2xl mx-auto mb-8 md:mb-10" style={{ color: "var(--secondary-text)" }}>
                        Is your website ready for the 2026 search landscape? Get a detailed breakdown of your site's health and a roadmap to top rankings.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                        {/* No glow (Technical SEO set): the green boxShadow and the hover
                            shadow are removed; the slight grow on hover stays. */}
                        <Link
                            href="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-4 md:px-10 md:py-5 rounded-full font-bold text-sm sm:text-base md:text-lg text-white transition-all transform hover:scale-105"
                            style={{
                                backgroundColor: "#166534",
                            }}
                        >
                            Claim Your Free Audit Today
                            <ArrowRight className="w-4 h-4 md:w-6 md:h-6 ml-2 flex-shrink-0" />
                        </Link>
                    </div>

                    {/* Stats strip (Technical SEO set): stacked on phones, three equal
                        columns from 640px, kept together in the centre on wide screens. */}
                    <div className="mt-10 md:mt-12 pt-8 border-t grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto" style={{ borderColor: "var(--border-color)" }}>
                        <div className="text-center">
                            <p className="text-xl lg:text-2xl font-bold" style={{ color: "var(--foreground)" }}>100+</p>
                            <p className="text-xs sm:text-sm uppercase tracking-wider sm:tracking-widest" style={{ color: "var(--secondary-text)" }}>SEO Factors Checked</p>
                        </div>
                        <div className="text-center">
                            <p className="text-xl lg:text-2xl font-bold" style={{ color: "var(--foreground)" }}>24-Hour</p>
                            <p className="text-xs sm:text-sm uppercase tracking-wider sm:tracking-widest" style={{ color: "var(--secondary-text)" }}>Audit Delivery</p>
                        </div>
                        <div className="text-center">
                            <p className="text-xl lg:text-2xl font-bold" style={{ color: "var(--foreground)" }}>Zero</p>
                            <p className="text-xs sm:text-sm uppercase tracking-wider sm:tracking-widest" style={{ color: "var(--secondary-text)" }}>Obligation</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
