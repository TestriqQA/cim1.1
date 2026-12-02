import type { ReactNode } from "react";
import { Award, TrendingUp, Target, Medal, Clock, Headset, Trophy } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Divider grid: no boxes, the 6 reasons split by 1px lines (the grid's own background shows through
// a 1px gap). 3x2 from lg, 2x3 from md, one column on phones; every layout fills its last row.
// Icons: Partner = Award (was CheckCircle), Proven Results = Medal (Award is the partner), team = Headset (was Users),
// Trend Expertise = TrendingUp (as "Trend Analysis"), Intent-Driven = Target (as the hero's "High Intent").
const reasons: { icon: LucideIcon; key: string; title: ReactNode; description: string }[] = [
    {
        icon: Award,
        key: "partner",
        title: <Link href="/about" className="hover:underline">Pinterest Partner</Link>,
        description: "Certified expertise with access to beta features and priority support from Pinterest.",
    },
    {
        icon: TrendingUp,
        key: "trends",
        title: "Trend Expertise",
        description: "Deep understanding of Pinterest Trends to capitalize on seasonal and emerging interests.",
    },
    {
        icon: Target,
        key: "intent",
        title: "Intent-Driven Strategy",
        description: "Targeting users actively planning purchases, not just casually browsing.",
    },
    {
        icon: Medal,
        key: "results",
        title: "Proven Results",
        description: "Consistent track record of driving traffic, saves, and conversions for our clients.",
    },
    {
        icon: Clock,
        key: "evergreen",
        title: "Evergreen Content",
        description: "Pins that continue driving traffic for months, unlike fleeting social posts.",
    },
    {
        icon: Headset,
        key: "team",
        title: "Dedicated Team",
        description: "Pinterest specialists who live and breathe visual discovery marketing.",
    },
];

// The two stat boxes of the old left column, kept as bento cards under the intro.
const stats = [
    { value: "Higher", label: "Users say Pinterest helps them start new projects" },
    { value: "Strong", label: "Higher conversion rate vs. other platforms" },
];

export default function WhyChooseUs() {
    return (
        <section className="py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: "var(--card-bg)" }}>
            <div className="mx-auto px-4 sm:px-6 md:px-12 xl:px-20 relative z-10">
                {/* Header */}
                <div className="text-center mb-10 md:mb-12">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{ backgroundColor: "rgba(230, 0, 35, 0.1)", borderColor: "rgba(230, 0, 35, 0.3)" }}
                    >
                        <Trophy className="w-4 h-4" style={{ color: "var(--accent-pinterest-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-pinterest-text)" }}>
                            Why Choose Us
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Why Choose <span style={{ color: "var(--accent-pinterest-text)" }}>Us</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto mb-6 sm:mb-8" style={{ color: "var(--secondary-text)" }}>
                        We understand Pinterest&apos;s unique position as a visual discovery and planning platform.
                        Our strategies are built to capture high-intent users at the moment of inspiration.
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                        {stats.map((stat) => (
                            <div
                                key={stat.value}
                                className="rounded-2xl px-3 py-3 sm:px-4 sm:py-4"
                                style={{ backgroundColor: "var(--background)" }}
                            >
                                <p className="text-xl sm:text-2xl font-bold" style={{ color: "var(--accent-pinterest-text)" }}>{stat.value}</p>
                                <p className="text-xs sm:text-sm" style={{ color: "var(--secondary-text)" }}>{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Divider grid */}
                <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ backgroundColor: "var(--border-color)" }}>
                    {reasons.map(({ icon: Icon, key, title, description }) => (
                        <li
                            key={key}
                            className="group flex flex-col gap-4 px-1 py-6 sm:p-6 md:p-8"
                            style={{ backgroundColor: "var(--card-bg)" }}
                        >
                            <div
                                className="w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-200 group-hover:!bg-[#c8001e] group-hover:!text-white"
                                style={{ backgroundColor: "rgba(230, 0, 35, 0.12)", color: "var(--accent-pinterest-text)" }}
                            >
                                <Icon className="w-6 h-6" aria-hidden="true" />
                            </div>
                            <div>
                                <h3 className="text-lg md:text-xl font-bold mb-2 leading-snug" style={{ color: "var(--foreground)" }}>
                                    {title}
                                </h3>
                                <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                                    {description}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
