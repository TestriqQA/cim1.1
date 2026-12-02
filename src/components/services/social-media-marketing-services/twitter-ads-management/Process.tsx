import type { ReactNode } from "react";
import { Search, PenTool, Calendar, TrendingUp, ChartColumn, Rocket, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Vertical timeline (as on the approved Facebook page). A line runs down the left on phones and down the middle
// from lg, where the steps alternate left / right and are staggered: each card spans 2 grid rows starting one
// row below the last. Black and white page (X logo): each dot holds the step icon in var(--background) on a
// var(--foreground) disc (21:1 light, 17:1 dark); the step chip is a foreground tint. The steps have no point
// lists or phase labels, so the chip reads "Step N" and there are no point chips.
// Icons: Trend Hijacking = TrendingUp (same as "Real-Time Trend Jacking" in Our Services; was Zap);
// ROI Reporting = ChartColumn (was BarChart, the same icon).
const linkClass = "text-[var(--foreground)] hover:underline underline underline-offset-2";

const steps: { icon: LucideIcon; title: string; description: ReactNode }[] = [
    {
        icon: Search,
        title: "X Channel Audit & Strategy",
        description: "We analyze your current X presence, competitor landscape, and the specific Twitter audience targeting segments that matter for your niche.",
    },
    {
        icon: PenTool,
        title: "Audience & Voice Development",
        description: <>Crafting a unique, authentic brand voice while setting up <Link href="/services/seo-services/technical-seo-services" className={linkClass}>Twitter conversion tracking</Link> to ensure every interaction is measurable.</>,
    },
    {
        icon: Calendar,
        title: "Strategic Content Planning",
        description: "Planning a dynamic mix of viral threads and polls, integrated with hashtag optimization to maximize your discoverability.",
    },
    {
        icon: TrendingUp,
        title: "Real-Time Trend Hijacking",
        description: "24/7 monitoring of global trends to insert your brand into the cultural zeitgeist and drive massive viral reach.",
    },
    {
        icon: Rocket,
        title: "Growth Acceleration & X Ads",
        description: <>Scaling reach through targeted <Link href="/services/performance-marketing" className={linkClass}>Twitter ads management</Link>, from promoted tweets to <Link href="/services/social-media-marketing-services/video-marketing-agency" className={linkClass}>X video ads</Link> using data-driven tactics.</>,
    },
    {
        icon: ChartColumn,
        title: "ROI Reporting & Optimization",
        description: "Monthly X ads reporting and ROI analytics, focusing on performance metrics that translate to bottom-line growth.",
    },
];

export default function Process() {
    return (
        <section id="process" className="py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: "var(--background)" }}>
            <div className="mx-auto px-4 sm:px-6 md:px-12 xl:px-20 relative z-10">
                {/* Header */}
                <div className="text-center mb-10 md:mb-12">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6"
                        style={{
                            backgroundColor: "color-mix(in srgb, var(--foreground) 8%, transparent)",
                            borderColor: "color-mix(in srgb, var(--foreground) 22%, transparent)",
                        }}
                    >
                        <Workflow className="w-4 h-4" style={{ color: "var(--foreground)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>Our Process</span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Our Proven Process
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        A data-backed framework to turn followers into loyal customers.
                    </p>
                </div>

                {/* Timeline */}
                <ol className="relative lg:grid lg:grid-cols-2 lg:gap-x-20">
                    {/* The line */}
                    <span
                        className="absolute top-0 bottom-0 left-4 sm:left-[18px] lg:left-1/2 w-px -translate-x-1/2"
                        style={{ backgroundColor: "var(--border-color)" }}
                        aria-hidden="true"
                    />

                    {steps.map(({ icon: Icon, title, description }, idx) => {
                        const right = idx % 2 === 1;
                        return (
                            <li
                                key={title}
                                className={`relative pl-10 sm:pl-14 pb-6 md:pb-8 last:pb-0 lg:pl-0 lg:row-span-2 ${right ? "lg:col-start-2" : "lg:col-start-1"}`}
                                style={{ gridRowStart: idx + 1 }}
                            >
                                {/* Dot with the step icon */}
                                <span
                                    className={`absolute left-0 top-5 w-8 h-8 sm:w-9 sm:h-9 rounded-full ${right ? "lg:left-[-58px]" : "lg:left-auto lg:right-[-58px]"} flex items-center justify-center bg-[var(--foreground)] text-[var(--background)] ring-4 ring-[var(--background)]`}
                                    aria-hidden="true"
                                >
                                    <Icon className="w-4 h-4" />
                                </span>

                                <article
                                    className="p-4 sm:p-5 md:p-6 rounded-3xl border transition-colors duration-200 hover:!border-[var(--foreground)]"
                                    style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--border-color)" }}
                                >
                                    <span
                                        className="inline-block px-3 py-1 mb-3 rounded-full text-xs font-semibold"
                                        style={{ backgroundColor: "color-mix(in srgb, var(--foreground) 8%, transparent)", color: "var(--foreground)" }}
                                    >
                                        Step {idx + 1}
                                    </span>
                                    <h3 className="text-lg md:text-xl font-bold leading-snug mb-2" style={{ color: "var(--foreground)" }}>
                                        {title}
                                    </h3>
                                    <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                                        {description}
                                    </p>
                                </article>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}
