"use client";

import { ArrowRight, Rocket, CheckCircle2 } from "lucide-react";
import Link from "next/link";

// CTA redesign (matches the approved Google Ads CTA, 1 Dec 2026): split box.
// Left: pill, heading, text, button. Right: how the launch runs. Process step 1
// ("Setup & Pixel") has no detail list, so the panel lists the four Process
// step titles instead. Removed: the background glow, the X logo tile that grew
// on hover (the logo is in the hero card), the box's hover border and the
// button's shadow and grow. The button is solid black in the light theme and
// white in the dark one (X's logo colours, user 1 Dec 2026), slightly faded on
// hover/focus, with a focus ring.
// Phones (user, 1 Dec 2026: "fix the CTA section for small screen"): slimmer box
// padding (px-4 py-6), tighter gaps, and a smaller audit panel (p-4, 14px items)
// so each check fits on one line; 640px and up unchanged.
export default function CTA() {

    const launchSteps = ["Setup & Pixel", "Creative Strategy", "Launch & Amplify", "Analysis & Scale"];

    return (
        <section className="py-16 md:py-20 relative overflow-hidden border-t border-gray-400 dark:border-gray-800" style={{ backgroundColor: "var(--background)" }}>
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div
                    className="rounded-2xl sm:rounded-3xl border px-4 py-6 sm:p-8 md:p-12 grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center"
                    style={{
                        borderColor: "var(--border-color)",
                        backgroundColor: "var(--card-bg)"
                    }}
                >
                    {/* Left: the offer */}
                    <div className="text-center lg:text-left">
                        {/* Section pill (every section gets one), worded from the CTA's
                            own offer, "Launch your X Ads campaign". */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                            style={{
                                backgroundColor: "color-mix(in srgb, var(--foreground) 8%, transparent)",
                                borderColor: "color-mix(in srgb, var(--foreground) 22%, transparent)",
                            }}
                        >
                            <Rocket className="w-4 h-4" style={{ color: "var(--foreground)" }} />
                            <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                                Launch Your Campaign
                            </span>
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold mb-4 sm:mb-6 tracking-tight text-balance" style={{ color: "var(--foreground)" }}>
                            Start the Conversation
                        </h2>

                        <p className="text-base sm:text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-6 sm:mb-8" style={{ color: "var(--secondary-text)" }}>
                            Join the world&apos;s most influential audience. Launch your X Ads campaign today.
                        </p>

                        <Link
                            href="/contact"
                            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-4 rounded-full font-bold text-sm sm:text-base md:text-lg text-[var(--background)] bg-[var(--foreground)] transition-opacity duration-300 motion-reduce:transition-none hover:opacity-85 focus-visible:outline-none focus-visible:opacity-85 focus-visible:ring-2 focus-visible:ring-[var(--foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--card-bg)]"
                        >
                            Launch Campaign
                            <ArrowRight aria-hidden="true" className="w-5 h-5 flex-shrink-0 ml-2" />
                        </Link>
                    </div>

                    {/* Right: how the launch runs */}
                    <div
                        className="rounded-xl sm:rounded-2xl border p-4 sm:p-6 md:p-8"
                        style={{
                            backgroundColor: "var(--background)",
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
