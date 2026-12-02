import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardCheck, Youtube } from "lucide-react";

// Split box. The box is a deep YouTube red (FILL); YouTube red #FF0000 is only 4.0:1 with white. Left: pill, heading,
// text, benefits, button. Right: a see-through panel (white 7% + 15% border) listing what the free audit covers
// (Process step 1's 5 audit points). The 4 stat boxes were removed: 3 repeated the hero (Lower CPA, Traffic Growth,
// Client Retention) and "24/7 Expert Support" was not backed anywhere on the page.
const FILL = "#6b0000"; // deep YouTube red; white 12.9:1

const benefits = [
    "Free Channel Audit",
    "Custom Video Strategy",
    "Competitor Analysis",
    "Campaign Forecast",
];

// Same points as Process step 1 ("Channel Audit & Strategy"), same icon (ClipboardCheck).
const auditPoints = [
    "2026 Growth Roadmap",
    "KW Gap Analysis",
    "Technical SEO check",
    "Competitor audit",
    "Historical data review",
];

export default function CTA() {
    return (
        <section className="py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: "var(--background)" }}>
            <div className="mx-auto px-4 sm:px-6 md:px-12 xl:px-20 relative z-10">
                <div
                    className="relative rounded-2xl sm:rounded-3xl px-4 py-6 sm:p-8 md:p-12 overflow-hidden"
                    style={{ backgroundColor: FILL }}
                >
                    {/* Grid pattern, as in the hero */}
                    <div
                        className="absolute inset-0 opacity-[0.08] pointer-events-none"
                        style={{
                            backgroundImage: "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
                            backgroundSize: "40px 40px",
                        }}
                        aria-hidden="true"
                    />

                    <div className="relative z-10 grid lg:grid-cols-[1.2fr_1fr] gap-6 sm:gap-8 lg:gap-12 items-center">
                        {/* Left */}
                        <div className="text-center lg:text-left">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 mb-4 sm:mb-6">
                                <Youtube className="w-4 h-4 text-white" aria-hidden="true" />
                                <Link href="/about" className="text-sm font-semibold text-white hover:underline">
                                    Video Marketing Experts
                                </Link>
                            </div>

                            <h2 className="text-balance text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">
                                Ready to Scale Your Video Authority?
                            </h2>

                            <p className="text-base sm:text-lg text-white mb-6 max-w-xl mx-auto lg:mx-0">
                                Don&apos;t let your competitors own the screen. Claim your FREE YouTube Strategy Audit & Ads Roadmap today.
                            </p>

                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 sm:gap-y-3 mb-6 sm:mb-8 w-fit mx-auto lg:mx-0 text-left">
                                {benefits.map((benefit) => (
                                    <li key={benefit} className="flex items-center gap-2">
                                        <CheckCircle2 className="w-4 h-4 shrink-0 text-white" aria-hidden="true" />
                                        <span className="text-sm sm:text-base lg:text-sm xl:text-base text-white">{benefit}</span>
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href="/contact"
                                className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 sm:px-8 sm:py-4 bg-white hover:bg-[#fde8e8] rounded-full font-bold text-sm min-[375px]:text-base sm:text-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#6b0000]"
                                style={{ color: FILL }}
                            >
                                Claim Your Free Audit Now
                                <ArrowRight className="w-5 h-5 ml-2 shrink-0" aria-hidden="true" />
                            </Link>
                        </div>

                        {/* Right: what the audit covers */}
                        <div className="rounded-xl sm:rounded-2xl border border-white/15 bg-white/[0.07] p-4 sm:p-6 md:p-8">
                            <div className="flex items-center gap-3 mb-3 sm:mb-5">
                                <div className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-white bg-white/15">
                                    <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
                                </div>
                                <p className="text-base sm:text-lg font-bold text-white">
                                    What the free strategy audit covers
                                </p>
                            </div>
                            <ul className="space-y-2.5 sm:space-y-4">
                                {auditPoints.map((point) => (
                                    <li key={point} className="flex items-start gap-2.5 sm:gap-3">
                                        <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 shrink-0" style={{ color: "#ff9e9e" }} aria-hidden="true" />
                                        <span className="text-sm sm:text-base text-white/90">{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
