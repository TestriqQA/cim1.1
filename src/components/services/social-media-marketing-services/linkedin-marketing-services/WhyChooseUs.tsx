import type { ReactNode } from "react";
import {
    Award,
    ClipboardCheck,
    CircleDollarSign,
    Globe,
    ShieldCheck,
    Headset,
    Trophy,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Divider grid: no boxes, the 6 reasons split by 1px lines (the grid's own background shows through
// a 1px gap). 3x2 from lg, 2x3 from md, one column on phones; every layout fills its last row.
// Icons: tested implementations = ClipboardCheck (Zap is the Tech Stack "Automation" row), ROI =
// CircleDollarSign (TrendingUp was also the hero's old thought-leadership card), Global Reach = Globe
// (was Users), Future-Proof = ShieldCheck, support = Headset.
// The old file also held an unused second reason list; only the list that was rendered is kept.
const reasons: { icon: LucideIcon; title: string; description: ReactNode }[] = [
    {
        icon: Award,
        title: "LinkedIn Certified Experts",
        description: <>Our team holds the highest tier of <Link href="/about" className="text-[var(--accent-linkedin-text)] hover:underline underline underline-offset-2">LinkedIn Marketing certifications</Link> for B2B advertising.</>,
    },
    {
        icon: ClipboardCheck,
        title: "Rigorously Tested Implementations",
        description: "Flawless tracking setup (Insight Tags, API integrations) for global clients.",
    },
    {
        icon: CircleDollarSign,
        title: "Data-Driven ROI",
        description: "We've delivered sustained traffic growth and measurable CTR lifts for tech startups and enterprises alike.",
    },
    {
        icon: Globe,
        title: "Global Reach",
        description: "Expertise in US, EU, and APAC markets with multilingual LinkedIn strategy capabilities.",
    },
    {
        icon: ShieldCheck,
        title: "Future-Proof SEO",
        description: <>All content is optimized for AI Overviews and 2026 search intent signals (<Link href="/services/seo-services" className="text-[var(--accent-linkedin-text)] hover:underline underline underline-offset-2">SEO</Link>).</>,
    },
    {
        icon: Headset,
        title: "White-Glove Support",
        description: "Dedicated account management ensuring 100% transparency on every dollar spent.",
    },
];

export default function WhyChooseUs() {
    return (
        <section className="py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: "var(--card-bg)" }}>
            <div className="mx-auto px-4 sm:px-6 md:px-12 xl:px-20 relative z-10">
                {/* Header */}
                <div className="text-center mb-10 md:mb-12">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{ backgroundColor: "rgba(10, 102, 194, 0.1)", borderColor: "rgba(10, 102, 194, 0.3)" }}
                    >
                        <Trophy className="w-4 h-4" style={{ color: "var(--accent-linkedin-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-linkedin-text)" }}>
                            Why Choose Us
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6">
                        <span style={{ color: "var(--foreground)" }}>Why Partner with Our</span>{" "}
                        <span style={{ color: "var(--accent-linkedin-text)" }}>B2B LinkedIn Agency?</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Future-proof your B2B growth with elite strategies optimized for AI Overviews and 2026 search intent.
                    </p>
                </div>

                {/* Divider grid */}
                <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ backgroundColor: "var(--border-color)" }}>
                    {reasons.map(({ icon: Icon, title, description }) => (
                        <li
                            key={title}
                            className="group flex flex-col gap-4 px-1 py-6 sm:p-6 md:p-8"
                            style={{ backgroundColor: "var(--card-bg)" }}
                        >
                            <div
                                className="w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-200 group-hover:!bg-[#0a66c2] group-hover:!text-white"
                                style={{ backgroundColor: "rgba(10, 102, 194, 0.12)", color: "var(--accent-linkedin-text)" }}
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
