"use client";

import { ArrowRight, PenTool, SearchCheck } from "lucide-react";
import Link from "next/link";

export default function CTA() {
    // Content SEO Emerald theme color
    const contentEmerald = "#10b981";

    return (
        <section className="py-16 md:py-20 relative overflow-hidden border-t" style={{ backgroundColor: "var(--background)", borderColor: "#555555" }}>
            {/* Background Gradient */}
            <div
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-50"
            />

            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div
                    className="relative rounded-3xl overflow-hidden border p-6 sm:p-8 md:p-12 text-center"
                    style={{
                        background: "linear-gradient(135deg, var(--card-bg) 0%, var(--background) 100%)",
                        borderColor: "var(--border-color)"
                    }}
                >
                    {/* Decorative pens: desktop only (Technical SEO set, 1 Dec 2026).
                        Below 1024px they overlapped the pill, heading and stats. */}
                    <div aria-hidden="true" className="hidden lg:block absolute top-8 left-8 opacity-5">
                        <PenTool className="w-24 h-24" style={{ color: contentEmerald }} />
                    </div>
                    <div aria-hidden="true" className="hidden lg:block absolute bottom-8 right-8 opacity-5">
                        <PenTool className="w-32 h-32" style={{ color: contentEmerald }} />
                    </div>

                    {/* Section pill (Technical SEO set, 1 Dec 2026), worded from this
                        CTA's own offer ("Book Your Free Content Strategy Audit Today");
                        SearchCheck = an audit / inspection. */}
                    <div
                        className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${contentEmerald}15`,
                            borderColor: `${contentEmerald}40`,
                        }}
                    >
                        <SearchCheck className="w-4 h-4" style={{ color: "var(--accent-green-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-green-text)" }}>
                            Free Content Strategy Audit
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight" style={{ color: "var(--foreground)" }}>
                        {/* Non-breaking space: "Your" sat alone on a line at 320px. */}
                        Ready to Scale{" "}Your <br />
                        <span style={{ color: "var(--accent-green-text)" }}>Organic Growth?</span>
                    </h2>

                    <p className="text-base md:text-xl max-w-3xl mx-auto mb-8 md:mb-10" style={{ color: "var(--secondary-text)" }}>
                        Don&apos;t let your competitors own the first page. Partner with the best <Link href="/about" className="underline underline-offset-2 hover:text-[var(--accent-green-text)] transition-colors">SEO content agency</Link> for startups and enterprises today.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                        {/* Emerald glow (boxShadow 0 4px 20px) and the hover shadow removed
                            (Technical SEO set, 1 Dec 2026). The slight grow on hover stays. */}
                        <Link
                            href="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-4 md:px-10 md:py-5 rounded-full font-bold text-sm sm:text-base md:text-lg text-white transition-all transform hover:scale-105"
                            style={{
                                backgroundColor: "#15803d",
                            }}
                        >
                            <span className="text-center">Book Your Free Content Strategy Audit Today</span>
                            <ArrowRight className="w-4 h-4 md:w-6 md:h-6 ml-2 flex-shrink-0" />
                        </Link>
                        <Link
                            href="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-4 md:px-10 md:py-5 rounded-full font-bold text-sm sm:text-base md:text-lg border transition-all hover:bg-accent"
                            style={{
                                borderColor: "var(--border-color)",
                                color: "var(--foreground)"
                            }}
                        >
                            Hire an SEO Content Expert
                        </Link>
                    </div>

                    {/* Stats strip (Technical SEO set, 1 Dec 2026): the vague "Strong /
                        Content ROI in 12 Months" was removed. The two concrete items
                        stay, stacked on phones and side by side from 640. */}
                    <div className="mt-10 md:mt-12 pt-8 border-t grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto" style={{ borderColor: "var(--border-color)" }}>
                        <div className="text-center">
                            <p className="text-xl lg:text-2xl font-bold" style={{ color: "var(--foreground)" }}>100%</p>
                            <p className="text-xs sm:text-sm uppercase tracking-wider sm:tracking-widest" style={{ color: "var(--secondary-text)" }}>Original, Human-Verified Content</p>
                        </div>
                        <div className="text-center">
                            <p className="text-xl lg:text-2xl font-bold" style={{ color: "var(--foreground)" }}>Free</p>
                            <p className="text-xs sm:text-sm uppercase tracking-wider sm:tracking-widest" style={{ color: "var(--secondary-text)" }}>Website Content Health Audit</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
