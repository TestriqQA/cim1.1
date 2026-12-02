import Link from "next/link";
import { ArrowRight, CheckCircle2, Instagram, SearchCheck } from "lucide-react";

// Split box on a deep Instagram magenta (FILL); magenta #E1306C is only 4.3:1 with white. Left: pill, heading,
// text, benefits, button. Right: a see-through panel (white 7% + 15% border) listing what the free audit covers
// (Process step 1's 5 audit points). The 4 stat boxes were removed: "2B+ Monthly Users" repeated the hero,
// "Strong Avg. Growth", "Strong Engagement Boost" and "High Discovery Rate" were vague (and the last two echoed hero stats).
const FILL = "#6b0f33"; // deep magenta; white 12.1:1

const benefits = [
    "Free Instagram Audit & Growth Plan",
    "Expert 2026 Strategy",
    "ROI-Focused Management",
    "High-Retention Reels Production",
];

// Same points as Process step 1 ("Instagram Account Audit & Optimization").
const auditPoints = [
    "Profile performance audit",
    "Competitor aesthetic mapping",
    "Algorithm signal analysis",
    "Content gap discovery",
    "Conversion trap detection",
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
                                <Instagram className="w-4 h-4 text-white" aria-hidden="true" />
                                <span className="text-sm font-semibold text-white">Instagram Experts</span>
                            </div>

                            <h2 className="text-balance text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">
                                Ready to Dominate the Feed?
                            </h2>

                            <p className="text-base sm:text-lg text-white mb-6 max-w-xl mx-auto lg:mx-0">
                                Don&apos;t let your brand get lost in the scroll. Partner with an <Link href="/about" className="underline underline-offset-2 font-semibold hover:no-underline">Instagram Marketing Company</Link> that knows how to turn views into value.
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
                                className="w-full sm:w-auto inline-flex items-center justify-center text-center px-5 py-3 sm:px-8 sm:py-4 bg-white hover:bg-[#fce4ec] rounded-full font-bold text-sm min-[375px]:text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#6b0f33]"
                                style={{ color: FILL }}
                            >
                                CLAIM YOUR FREE INSTAGRAM AUDIT & GROWTH PLAN
                                <ArrowRight className="w-5 h-5 ml-2 shrink-0" aria-hidden="true" />
                            </Link>
                        </div>

                        {/* Right: what the audit covers */}
                        <div className="rounded-xl sm:rounded-2xl border border-white/15 bg-white/[0.07] p-4 sm:p-6 md:p-8">
                            <div className="flex items-center gap-3 mb-3 sm:mb-5">
                                <div className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-white bg-white/15">
                                    <SearchCheck className="w-5 h-5" aria-hidden="true" />
                                </div>
                                <p className="text-base sm:text-lg font-bold text-white">
                                    What the free audit covers
                                </p>
                            </div>
                            <ul className="space-y-2.5 sm:space-y-4">
                                {auditPoints.map((point) => (
                                    <li key={point} className="flex items-start gap-2.5 sm:gap-3">
                                        <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 shrink-0" style={{ color: "#ffb3cc" }} aria-hidden="true" />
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
