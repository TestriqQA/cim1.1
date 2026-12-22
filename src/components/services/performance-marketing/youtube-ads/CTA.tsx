"use client";

import { ArrowRight, CalendarCheck, CheckCircle2 } from "lucide-react";
import Link from "next/link";

// CTA redesign (as the approved Google Ads CTA, "Split with audit list"). Left:
// pill, heading, text, button. Right: what the strategy session covers, using
// the 3 deliverables of Process step 1 (Audience Research). Removed: the
// pulsing play-button icon, the button's glow and grow, and the red wash.
// Button is solid #c5221f (white text 5.8:1), hover/focus #a50e0e (7.9:1).
// Phones (user, 1 Dec 2026: "fix the CTA section for small screen"): slimmer box
// padding (px-4 py-6), tighter gaps, and a smaller audit panel (p-4, 14px items)
// so each check fits on one line; 640px and up unchanged.
export default function CTA() {
    const youtubeRed = "#FF0000";

    const sessionCovers = ["Audience personas", "Keyword analysis", "Placement lists"];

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
                        {/* Section pill, worded from the CTA's own offer, "Schedule your strategy session". */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                            style={{
                                backgroundColor: `${youtubeRed}15`,
                                borderColor: `${youtubeRed}40`,
                            }}
                        >
                            <CalendarCheck className="w-4 h-4" style={{ color: "var(--accent-red-text)" }} />
                            <span className="text-sm font-semibold" style={{ color: "var(--accent-red-text)" }}>
                                Strategy Session
                            </span>
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold mb-4 sm:mb-6 tracking-tight text-balance" style={{ color: "var(--foreground)" }}>
                            Ready to Start{" "}
                            <span style={{ color: "var(--accent-red-text)" }}>Recording?</span>
                        </h2>

                        <p className="text-base sm:text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-6 sm:mb-8" style={{ color: "var(--secondary-text)" }}>
                            Let&apos;s create video campaigns that drive real growth. Schedule your strategy session today.
                        </p>

                        <Link
                            href="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-4 rounded-md font-bold text-base md:text-lg text-white bg-[#97288e] transition-colors duration-300 motion-reduce:transition-none hover:bg-[#97288e] focus-visible:outline-none focus-visible:bg-[#97288e] focus-visible:ring-2 focus-visible:ring-(--rd-accent) focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] rd-cta"
                        >
                            Get Your Proposal
                            <ArrowRight aria-hidden="true" className="w-5 h-5 ml-2 flex-shrink-0" />
                        </Link>
                    </div>

                    {/* Right: what the strategy session covers */}
                    <div
                        className="rounded-xl sm:rounded-2xl border p-4 sm:p-6 md:p-8"
                        style={{
                            backgroundColor: "var(--card-bg)",
                            borderColor: "var(--border-color)",
                        }}
                    >
                        <p className="text-base sm:text-lg font-bold mb-3 sm:mb-5" style={{ color: "var(--foreground)" }}>
                            What the strategy session covers
                        </p>
                        <ul className="space-y-2.5 sm:space-y-4">
                            {sessionCovers.map((item) => (
                                <li key={item} className="flex items-center gap-2.5 sm:gap-3">
                                    <CheckCircle2 aria-hidden="true" className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" style={{ color: "var(--accent-green-text)" }} />
                                    <span className="text-sm sm:text-base font-medium" style={{ color: "var(--foreground)" }}>
                                        {item}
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
