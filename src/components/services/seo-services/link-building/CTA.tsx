"use client";

import { ArrowRight, Link2, SearchCheck } from "lucide-react";
import Link from "next/link";

export default function CTA() {
    // Link Building Cyan theme color
    const linkCyan = "#06b6d4";

    return (
        <section className="py-16 md:py-20 relative overflow-hidden border-t" style={{ backgroundColor: "var(--background)", borderColor: "#555555" }}>
            {/* Background elements */}

            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div
                    className="relative rounded-3xl overflow-hidden border p-6 sm:p-8 md:p-12 text-center"
                    style={{
                        background: "linear-gradient(180deg, var(--card-bg) 0%, var(--background) 100%)",
                        borderColor: "var(--border-color)"
                    }}
                >
                    {/* Decorative links: desktop only (Technical SEO set, 30 Nov 2026).
                        Below 1024px they overlapped the pill and heading. */}
                    <div aria-hidden="true" className="hidden lg:block absolute top-10 left-10 opacity-5 animate-bounce delay-1000 duration-[3000ms]">
                        <Link2 className="w-16 h-16" style={{ color: linkCyan }} />
                    </div>
                    <div aria-hidden="true" className="hidden lg:block absolute bottom-10 right-10 opacity-5 animate-bounce delay-500 duration-[4000ms]">
                        <Link2 className="w-24 h-24" style={{ color: linkCyan }} />
                    </div>

                    {/* Section pill (Technical SEO set, 30 Nov 2026), worded from this
                        CTA's own offer ("Get Free Link Audit"); SearchCheck = an audit. */}
                    <div
                        className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${linkCyan}15`,
                            borderColor: `${linkCyan}40`,
                        }}
                    >
                        <SearchCheck className="w-4 h-4" style={{ color: linkCyan }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-cyan-text)" }}>
                            Free Link Audit
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight" style={{ color: "var(--foreground)" }}>
                        Ready to{" "}Build <br />
                        <span style={{ color: "var(--accent-cyan-text)" }}>Authority?</span>
                    </h2>

                    <p className="text-base md:text-xl max-w-2xl mx-auto mb-8 md:mb-10" style={{ color: "var(--secondary-text)" }}>
                        Stop struggling to get quality backlinks. Let our experts build your authority with proven, white-hat strategies.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                        {/* Cyan glow (boxShadow 0 4px 20px) and the hover shadow removed
                            (Technical SEO set, 30 Nov 2026). The slight grow on hover stays. */}
                        <Link
                            href="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-4 md:px-10 md:py-5 rounded-full font-bold text-sm sm:text-base md:text-lg text-white transition-all transform hover:scale-105"
                            style={{
                                background: `linear-gradient(135deg, ${linkCyan}, #3b82f6)`,
                            }}
                        >
                            Get Free Link Audit
                            <ArrowRight className="w-4 h-4 md:w-6 md:h-6 ml-2 flex-shrink-0" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
