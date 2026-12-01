import type { ReactNode } from "react";
import {
    Award,
    CircleDollarSign,
    Headset,
    ShieldCheck,
    Globe,
    Timer,
    Trophy,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Divider grid: no boxes, the 6 reasons split by 1px lines (the grid's own background shows through
// a 1px gap). 3x2 from lg, 2x3 from md, one column on phones; every layout fills its last row.
// Icons: ROAS = CircleDollarSign (TrendingUp is Process "Optimization & Scaling"), team = Headset
// (Users is "Lookalike & Custom Audiences"), Global Reach = Globe (was Sparkles), Fast = Timer
// (Zap is the Tech Stack "Automation" row), Transparency = ShieldCheck.
const reasons: { icon: LucideIcon; title: string; description: ReactNode }[] = [
    {
        icon: Award,
        title: "Meta Business Partner Status",
        description: "Directly verified by Meta for excellence in ad management and technical implementation. Access to beta features and priority support.",
    },
    {
        icon: CircleDollarSign,
        title: "Proven ROAS Results",
        description: <>Our clients average a strong <Link href="/services/performance-marketing" className="text-[var(--accent-facebook-text)] hover:underline underline underline-offset-2">Return on Ad Spend</Link>, verified via third-party audits. We focus on profit, not just impressions.</>,
    },
    {
        icon: Headset,
        title: "Dedicated Account Team",
        description: "You get a dedicated media buyer, strategist, and creative lead. Full alignment with your business goals and KPIs.",
    },
    {
        icon: ShieldCheck,
        title: "Full Transparency",
        description: "You own 100% of your data and ad account. We provide real-time dashboard access to all Facebook ads reporting and analytics.",
    },
    {
        icon: Globe,
        title: "Global Reach & Multilingual",
        description: "Expertise in managing campaigns across North America, Europe, India, and APAC with localized cultural nuances and strategies.",
    },
    {
        icon: Timer,
        title: "Fast & Agile Execution",
        description: "We launch and pivot in hours, not weeks, staying ahead of market shifts and the 2026 Meta algorithm updates.",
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
                        style={{ backgroundColor: "rgba(24, 119, 242, 0.1)", borderColor: "rgba(24, 119, 242, 0.3)" }}
                    >
                        <Trophy className="w-4 h-4" style={{ color: "var(--accent-facebook-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-facebook-text)" }}>
                            Why Choose Us
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6">
                        <span style={{ color: "var(--foreground)" }}>Why Choose Us for</span>{" "}
                        <span style={{ color: "var(--accent-facebook-text)" }}>Facebook Ads</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Partner with a team that delivers real results, not just impressions.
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
                                className="w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-200 group-hover:!bg-[#0a58ca] group-hover:!text-white"
                                style={{ backgroundColor: "rgba(24, 119, 242, 0.12)", color: "var(--accent-facebook-text)" }}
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
