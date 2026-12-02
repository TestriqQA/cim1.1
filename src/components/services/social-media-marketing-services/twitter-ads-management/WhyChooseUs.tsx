import type { ReactNode } from "react";
import {
    Award,
    ChartNoAxesCombined,
    Crosshair,
    Timer,
    Globe,
    CircleDollarSign,
    Trophy,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Divider grid (as on the approved Facebook page): no boxes, the 6 reasons split by 1px lines (the grid's own
// background shows through a 1px gap). 3x2 from lg, 2x3 from md, one column on phones; every layout fills its
// last row. The decorative orbit panel on the right was removed.
// Icons: Leadership = Award (Trophy is this section's pill), Traffic Growth = ChartNoAxesCombined (was Zap),
// Precision Targeting = Crosshair (was ShieldCheck), Real-Time Team = Timer (Users is "Influencer Marketing &
// Community"), ROI-Focused = CircleDollarSign (BarChart was also Process "ROI Reporting").
const reasons: { icon: LucideIcon; title: string; description: ReactNode }[] = [
    {
        icon: Award,
        title: "Proven Leadership",
        description: "As a global agency, we bring deep marketing excellence, navigating every shift from microblogging to the current X ecosystem.",
    },
    {
        icon: ChartNoAxesCombined,
        title: "Sustained Traffic Growth",
        description: <>We&apos;ve consistently delivered 300% <Link href="/services/seo-services" className="text-[var(--foreground)] hover:underline underline underline-offset-2">traffic growth</Link> for tech and SaaS clients, helping them dominate through aggressive X business strategies.</>,
    },
    {
        icon: Crosshair,
        // was "95% Precision Targeting" (unverified number)
        title: "Precision Targeting",
        description: "Using proprietary data layers and audience segments, we achieve high accuracy in reaching decision-makers, skyrocketing conversion success.",
    },
    {
        icon: Timer,
        title: "Real-Time & Agile Team",
        description: "We move at the speed of X. Our 24/7 'War Room' ensures your brand is always part of the right viral conversation at the right moment.",
    },
    {
        icon: Globe,
        title: "Global Reach, Local Nuance",
        description: "From the US to APAC, we understand regional cultural nuances, providing multilingual services to help global companies scale across borders.",
    },
    {
        icon: CircleDollarSign,
        title: "ROI-Focused & Transparent",
        description: "We are an ROI-driven X marketing company. No fluff, no 'vanity' retweets - we focus on leads, sales, and brand authority.",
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
                        style={{
                            backgroundColor: "color-mix(in srgb, var(--foreground) 8%, transparent)",
                            borderColor: "color-mix(in srgb, var(--foreground) 22%, transparent)",
                        }}
                    >
                        <Trophy className="w-4 h-4" style={{ color: "var(--foreground)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                            Why Choose Us
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6 leading-tight" style={{ color: "var(--foreground)" }}>
                        Why Choose Us for X Marketing?
                    </h2>
                    <p className="text-base sm:text-lg max-w-7xl mx-auto leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                        X is the town square of the internet. You need a partner who understands the nuance, speed, and
                        culture of the platform to truly stand out.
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
                                className="w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-200 group-hover:!bg-[var(--foreground)] group-hover:!text-[var(--background)]"
                                style={{ backgroundColor: "color-mix(in srgb, var(--foreground) 8%, transparent)", color: "var(--foreground)" }}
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
