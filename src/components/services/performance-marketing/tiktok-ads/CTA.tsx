"use client";

import { ArrowRight, SearchCheck, CheckCircle2 } from "lucide-react";
import Link from "next/link";

// CTA redesign, ported from Google Ads ("Split with audit list"). Left: pill,
// heading, text, button. Right: what the free audit covers, using the 3
// deliverables of Process step 1 (Discovery & Research).
// Removed: the bouncing / pulsing decorative Sparkles and Play icons, the
// button's glow and grow, and the 3 trust pills ("TikTok Partner" repeated the
// hero and Why Choose Us; "High Video Output" and "High View Volume" were vague).
// The button is solid #d6004a (white text 5.3:1) instead of the pink-to-cyan
// gradient (1.4:1 at the cyan end).
// Phones (user, 1 Dec 2026: "fix the CTA section for small screen"): slimmer box
// padding (px-4 py-6), tighter gaps, and a smaller audit panel (p-4, 14px items)
// so each check fits on one line; 640px and up unchanged.
export default function CTA() {
    // TikTok brand color
    const tiktokPink = "#ff0050";

    const auditChecks = ["Trend analysis", "Competitor audit", "Audience insights"];

    return (
        <section className="py-16 md:py-20 relative overflow-hidden border-t" style={{ backgroundColor: "var(--card-bg)", borderColor: "#555555" }}>
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div
                    className="rounded-2xl sm:rounded-3xl border px-4 py-6 sm:p-8 md:p-12 grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center"
                    style={{
                        backgroundColor: "var(--background)",
                        borderColor: "var(--border-color)",
                    }}
                >
                    {/* Left: the offer */}
                    <div className="text-center lg:text-left">
                        {/* Section pill (every section gets one), worded from the CTA's
                            own offer, "a free TikTok Ads audit". */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                            style={{
                                backgroundColor: `${tiktokPink}15`,
                                borderColor: `${tiktokPink}40`,
                            }}
                        >
                            <SearchCheck className="w-4 h-4" style={{ color: "var(--accent-pink-text)" }} />
                            <span className="text-sm font-semibold" style={{ color: "var(--accent-pink-text)" }}>
                                Free TikTok Ads Audit
                            </span>
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold mb-4 sm:mb-6 tracking-tight text-balance" style={{ color: "var(--foreground)" }}>
                            Ready to Go{" "}
                            <span
                                className="bg-clip-text text-transparent"
                                style={{ backgroundImage: "linear-gradient(135deg, var(--accent-pink-text), var(--accent-cyan-text))" }}
                            >
                                Viral?
                            </span>
                        </h2>

                        <p className="text-base sm:text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-6 sm:mb-8" style={{ color: "var(--secondary-text)" }}>
                            Get a free TikTok Ads audit and discover how to reach 1B+ users with engaging video content.
                        </p>

                        <Link
                            href="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-base md:text-lg text-white bg-[#d6004a] transition-colors duration-300 motion-reduce:transition-none hover:bg-[#b8003d] focus-visible:outline-none focus-visible:bg-[#b8003d] focus-visible:ring-2 focus-visible:ring-[#ff0050] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
                        >
                            Get Free Audit
                            <ArrowRight aria-hidden="true" className="w-5 h-5 ml-2 flex-shrink-0" />
                        </Link>
                    </div>

                    {/* Right: what the audit covers */}
                    <div
                        className="rounded-xl sm:rounded-2xl border p-4 sm:p-6 md:p-8"
                        style={{
                            backgroundColor: "var(--card-bg)",
                            borderColor: "var(--border-color)",
                        }}
                    >
                        <p className="text-base sm:text-lg font-bold mb-3 sm:mb-5" style={{ color: "var(--foreground)" }}>
                            What the free audit covers
                        </p>
                        <ul className="space-y-2.5 sm:space-y-4">
                            {auditChecks.map((check) => (
                                <li key={check} className="flex items-center gap-2.5 sm:gap-3">
                                    <CheckCircle2 aria-hidden="true" className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" style={{ color: "var(--accent-green-text)" }} />
                                    <span className="text-sm sm:text-base font-medium" style={{ color: "var(--foreground)" }}>
                                        {check}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
