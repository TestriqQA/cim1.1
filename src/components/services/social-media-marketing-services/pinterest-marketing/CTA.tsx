import Link from "next/link";
import { ArrowRight, CheckCircle2, SearchCheck } from "lucide-react";

// Split box on a deep Pinterest red (FILL); Pinterest red #E60023 itself is too bright for a large box.
// Left: pill, heading, text, button. Right: a see-through panel (white 7% + 15% border) listing what the free audit
// covers, split from Process step 1 ("Pinterest Audit"), which has no separate points.
// The 3-stat strip was removed: "High Impressions" and "Strong Avg. ROAS" were vague (ROAS repeats the hero),
// "500k+ Pin Saves" was an unverified number. There was no benefits list, so none is shown.
const FILL = "#6e0011"; // white 12.6:1

// From Process step 1: "We analyze your current presence, competitor boards, and identify high-intent keyword opportunities."
const auditPoints = [
    "Your current Pinterest presence",
    "Competitor boards",
    "High-intent keyword opportunities",
];

const PINTEREST_PATH =
    "M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z";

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
                                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d={PINTEREST_PATH} />
                                </svg>
                                <span className="text-sm font-semibold text-white">Pinterest Marketing</span>
                            </div>

                            <h2 className="text-balance text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">
                                Ready to Get Discovered?
                            </h2>

                            <p className="text-base sm:text-lg text-white mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0">
                                Turn Pinterest browsers into buyers. Let&apos;s create a visual strategy that inspires action.
                            </p>

                            <Link
                                href="/contact"
                                className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 sm:px-8 sm:py-4 bg-white hover:bg-[#fde8ea] rounded-full font-bold text-sm min-[375px]:text-base sm:text-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#6e0011]"
                                style={{ color: FILL }}
                            >
                                Get Free Audit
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
                                        <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 shrink-0" style={{ color: "#ffb3bc" }} aria-hidden="true" />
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
