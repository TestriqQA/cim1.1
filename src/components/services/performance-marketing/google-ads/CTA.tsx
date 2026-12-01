"use client";

import { ArrowRight, SearchCheck, CheckCircle2 } from "lucide-react";
import Link from "next/link";

// CTA redesign (user, 1 Dec 2026: "something simple and good"; chose A "Split
// with audit list"). Left: pill, heading, text, button. Right: what the free
// audit covers, using the 3 checks from Process step 1 (Account Audit).
// Removed: the two bouncing decorative search icons, the button's glow and grow,
// and the 3 trust pills (Google Premier Partner and Certified Experts repeated
// the hero and Why Choose Us; "Scaled Ad Spend" was vague).
// Decided by me when the user said "you decide the best": the text no longer
// promises "50% or more" ROAS (unverifiable), and the button is solid #1a56c4
// (white text 6.6:1) instead of the blue-to-green gradient (about 3:1 at the
// green end).
// Phones (user, 1 Dec 2026: "fix the CTA section for small screen"): slimmer box
// padding (px-4 py-6), tighter gaps, and a smaller audit panel (p-4, 14px items)
// so each check fits on one line; 640px and up unchanged.
export default function CTA() {
    // Google Ads brand colors
    const googleBlue = "#4285f4";
    const googleGreen = "#34a853";

    const auditChecks = ["Quality Score analysis", "Wasted spend audit", "Competitor analysis"];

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
                        {/* Section pill (user, 1 Dec 2026: every section gets one), worded
                            from the CTA's own offer, "a free account audit". */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                            style={{
                                backgroundColor: `${googleBlue}15`,
                                borderColor: `${googleBlue}40`,
                            }}
                        >
                            <SearchCheck className="w-4 h-4" style={{ color: "var(--accent-google-text)" }} />
                            <span className="text-sm font-semibold" style={{ color: "var(--accent-google-text)" }}>
                                Free Account Audit
                            </span>
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold mb-4 sm:mb-6 tracking-tight text-balance" style={{ color: "var(--foreground)" }}>
                            Ready to Grow with{" "}
                            <span
                                className="bg-clip-text text-transparent"
                                style={{ backgroundImage: `linear-gradient(135deg, ${googleBlue}, ${googleGreen})` }}
                            >
                                Google Ads?
                            </span>
                        </h2>

                        <p className="text-base sm:text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-6 sm:mb-8" style={{ color: "var(--secondary-text)" }}>
                            Get a free account audit and discover how we can improve your ROAS.
                        </p>

                        <Link
                            href="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-base md:text-lg text-white bg-[#1a56c4] transition-colors duration-300 motion-reduce:transition-none hover:bg-[#1747a6] focus-visible:outline-none focus-visible:bg-[#1747a6] focus-visible:ring-2 focus-visible:ring-[#4285f4] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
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
