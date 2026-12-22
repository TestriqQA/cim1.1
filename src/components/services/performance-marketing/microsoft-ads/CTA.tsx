"use client";

import { ArrowRight, Rocket, CheckCircle2 } from "lucide-react";
import Link from "next/link";

// CTA redesign (1 Dec 2026, as the approved Google Ads "Split with audit
// list"). Left: pill, heading, text, button. Right: how the campaign launch
// runs. Process step 1 (Import & Setup) has no details list, so the panel
// lists the four Process step titles instead (existing copy, nothing new).
// Removed: the tilted decorative lightning tile, the gradient wash, and the
// button's glow and grow. The button is solid #005A9E (white text 7.1:1;
// #0078D4 was 4.5:1), darker #004578 on hover/focus, with a focus ring.
// Phones (user, 1 Dec 2026: "fix the CTA section for small screen"): slimmer box
// padding (px-4 py-6), tighter gaps, and a smaller audit panel (p-4, 14px items)
// so each check fits on one line; 640px and up unchanged.
export default function CTA() {
    const msBlue = "#0078D4";

    const launchSteps = ["Import & Setup", "Keyword Expansion", "Audience Calibration", "Scale & Optimize"];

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
                        {/* Section pill (every section gets one), worded from the
                            CTA's own button, "Launch Campaign". */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                            style={{
                                backgroundColor: `${msBlue}15`,
                                borderColor: `${msBlue}40`,
                            }}
                        >
                            <Rocket className="w-4 h-4" style={{ color: "var(--accent-microsoft-text)" }} />
                            <span className="text-sm font-semibold" style={{ color: "var(--accent-microsoft-text)" }}>
                                Launch Your Campaign
                            </span>
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold mb-4 sm:mb-6 text-balance" style={{ color: "var(--foreground)" }}>
                            Ready to <span style={{ color: "var(--accent-microsoft-text)" }}>Expand Reach?</span>
                        </h2>

                        <p className="text-base sm:text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-6 sm:mb-8" style={{ color: "var(--secondary-text)" }}>
                            Tap into new audiences and lower your acquisition costs with Microsoft Ads.
                        </p>

                        <Link
                            href="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-4 rounded-lg font-bold text-base md:text-lg text-white bg-[#4b277a] transition-colors duration-300 motion-reduce:transition-none hover:bg-[#4b277a] focus-visible:outline-none focus-visible:bg-[#4b277a] focus-visible:ring-2 focus-visible:ring-(--rd-brand-text) focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] rd-cta"
                        >
                            Launch Campaign
                            <ArrowRight aria-hidden="true" className="w-5 h-5 ml-2 flex-shrink-0" />
                        </Link>
                    </div>

                    {/* Right: how the launch runs (the Process steps) */}
                    <div
                        className="rounded-xl sm:rounded-2xl border p-4 sm:p-6 md:p-8"
                        style={{
                            backgroundColor: "var(--card-bg)",
                            borderColor: "var(--border-color)",
                        }}
                    >
                        <p className="text-base sm:text-lg font-bold mb-3 sm:mb-5" style={{ color: "var(--foreground)" }}>
                            How we launch your campaign
                        </p>
                        <ul className="space-y-2.5 sm:space-y-4">
                            {launchSteps.map((step) => (
                                <li key={step} className="flex items-center gap-2.5 sm:gap-3">
                                    <CheckCircle2 aria-hidden="true" className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" style={{ color: "var(--accent-green-text)" }} />
                                    <span className="text-sm sm:text-base font-medium" style={{ color: "var(--foreground)" }}>
                                        {step}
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
