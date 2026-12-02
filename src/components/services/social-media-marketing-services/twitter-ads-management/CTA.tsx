import Link from "next/link";
import { ArrowRight, CheckCircle2, SearchCheck } from "lucide-react";

// Split box (as on the approved Facebook page). Black and white page (X logo): the box is near-black #111111
// in both themes (white 18.9:1), with a white/10 border so it still reads on the dark theme's #0a0a0a.
// Left: pill, heading, text, button (white, #111111 text). Right: a see-through panel listing what the free
// audit covers. Process step 1 ("X Channel Audit & Strategy") has no point list, so the points are the three
// things its description says it analyzes.
// Removed: the 3 stat boxes ("100k+ Followers Gained" unverified number, "High Impressions" vague,
// "24/7 Trend Monitoring" repeats Our Services / Process), the background gradient and the top hairline.
const FILL = "#111111";

const auditPoints = [
    "Your current X presence",
    "Competitor landscape",
    "Twitter audience targeting segments for your niche",
];

export default function CTA() {
    return (
        <section className="py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: "var(--background)" }}>
            <div className="mx-auto px-4 sm:px-6 md:px-12 xl:px-20 relative z-10">
                <div
                    className="relative rounded-2xl sm:rounded-3xl border border-white/10 px-4 py-6 sm:p-8 md:p-12 overflow-hidden"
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
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                                <span className="text-sm font-semibold text-white">Free X Audit</span>
                            </div>

                            <h2 className="text-balance text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">
                                Ready to Start Trending?
                            </h2>

                            <p className="text-base sm:text-lg text-white mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0">
                                Don&apos;t just watch the conversation happen. Drive it. Let&apos;s build your X strategy today.
                            </p>

                            <Link
                                href="/contact"
                                className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 sm:px-8 sm:py-4 bg-white hover:bg-[#e5e5e5] rounded-full font-bold text-sm min-[375px]:text-base sm:text-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]"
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
                                        <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 shrink-0" style={{ color: "#d4d4d4" }} aria-hidden="true" />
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
