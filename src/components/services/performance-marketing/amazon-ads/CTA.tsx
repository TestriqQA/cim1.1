"use client";

import { ArrowRight, ShoppingCart, CheckCircle2 } from "lucide-react";
import Link from "next/link";

// CTA redesign (as the approved Google Ads CTA, 1 Dec 2026, A "Split with
// audit list"). Left: pill, heading, text, button. Right: where the work
// starts, Process step 1 (Listing Audit); its three checks are the three things
// that step's own description names (the steps have no detail lists).
// Removed: the bouncing cart icon, the gradient wash, the button's shadow and
// grow. The button was Buy Box yellow #FFD814 with dark text; it is now solid
// dark orange #a93c9d (white text 5.2:1), darker on hover/focus.
// Phones (user, 1 Dec 2026: "fix the CTA section for small screen"): slimmer box
// padding (px-4 py-6), tighter gaps, and a smaller audit panel (p-4, 14px items)
// so each check fits on one line; 640px and up unchanged.
export default function CTA() {
    // Amazon brand color
    const amazonOrange = "#FF9900";

    const auditChecks = ["Product content", "SEO keywords", "Conversion rate readiness"];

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
                            own text, "Ready to Scale Sales?"; the CTA's old cart icon. */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                            style={{
                                backgroundColor: `${amazonOrange}15`,
                                borderColor: `${amazonOrange}40`,
                            }}
                        >
                            <ShoppingCart className="w-4 h-4" style={{ color: "var(--accent-orange-text)" }} />
                            <span className="text-sm font-semibold" style={{ color: "var(--accent-orange-text)" }}>
                                Scale Your Sales
                            </span>
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold mb-4 sm:mb-6 tracking-tight text-balance" style={{ color: "var(--foreground)" }}>
                            Ready to <span style={{ color: "var(--accent-orange-text)" }}>Scale Sales?</span>
                        </h2>

                        <p className="text-base sm:text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-6 sm:mb-8" style={{ color: "var(--secondary-text)" }}>
                            Join the agencies and brands generating millions in revenue on Amazon.
                        </p>

                        <Link
                            href="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-4 rounded-md font-bold text-base md:text-lg text-white bg-[#97288e] transition-colors duration-300 motion-reduce:transition-none hover:bg-[#97288e] focus-visible:outline-none focus-visible:bg-[#97288e] focus-visible:ring-2 focus-visible:ring-(--rd-accent) focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] rd-cta"
                        >
                            Start Selling More
                            <ArrowRight aria-hidden="true" className="w-5 h-5 ml-2 flex-shrink-0" />
                        </Link>
                    </div>

                    {/* Right: what the first step covers */}
                    <div
                        className="rounded-xl sm:rounded-2xl border p-4 sm:p-6 md:p-8"
                        style={{
                            backgroundColor: "var(--card-bg)",
                            borderColor: "var(--border-color)",
                        }}
                    >
                        <p className="text-base sm:text-lg font-bold mb-3 sm:mb-5" style={{ color: "var(--foreground)" }}>
                            Selling more starts with a Listing Audit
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
