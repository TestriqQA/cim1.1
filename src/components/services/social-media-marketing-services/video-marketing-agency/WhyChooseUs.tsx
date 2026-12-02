import type { ReactNode } from "react";
import {
    TrendingUp,
    Headset,
    ShieldCheck,
    CircleDollarSign,
    MonitorSmartphone,
    Handshake,
    Trophy,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Divider grid: no boxes, the 6 reasons split by 1px lines (the grid's own background shows through
// a 1px gap). 3x2 from lg, 2x3 from md, one column on phones; every layout fills its last row.
// Icons: experts = Headset (Users is "B2B Lead Generation"), CPA = CircleDollarSign (was Zap),
// devices = MonitorSmartphone (was Clapperboard), retention = Handshake (Sparkles is "Growth for Startups").
const reasons: { key: string; icon: LucideIcon; title: ReactNode; description: ReactNode }[] = [
    {
        key: "traffic",
        icon: TrendingUp,
        title: "Sustained Traffic Growth",
        description: <>Proven results using the latest <Link href="/services/seo-services" className="text-[var(--accent-youtube-text)] hover:underline underline underline-offset-2">video SEO</Link> techniques. We use data to drive real scale.</>,
    },
    {
        key: "experts",
        icon: Headset,
        title: "Dedicated Experts",
        description: "Google-certified Campaign Managers assigned to every account for global scale and precision.",
    },
    {
        key: "eeat",
        icon: ShieldCheck,
        title: <Link href="/services/seo-services" className="hover:underline">EEAT Certified</Link>,
        description: "Content is fact-checked, authority-driven, and compliant with the latest Google Core updates.",
    },
    {
        // was "25% CPA Reduction" (unverified number)
        key: "cpa",
        icon: CircleDollarSign,
        title: "Consistent CPA Reduction",
        description: "Optimized funnels and creative testing consistently lower acquisition costs across any niche.",
    },
    {
        key: "devices",
        icon: MonitorSmartphone,
        title: "Multi-Device Mastery",
        description: "Optimized for everything from 4K Smart TVs to mobile devices, ensuring maximum engagement.",
    },
    {
        // was "95% Client Retention" (unverified number; the hero says "High Client Retention")
        key: "retention",
        icon: Handshake,
        title: "High Client Retention",
        description: "Long-term partnerships built on transparency, results, and consistent ROI growth.",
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
                        style={{ backgroundColor: "rgba(255, 0, 0, 0.1)", borderColor: "rgba(255, 0, 0, 0.3)" }}
                    >
                        <Trophy className="w-4 h-4" style={{ color: "var(--accent-youtube-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-youtube-text)" }}>
                            Why Choose Us
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6">
                        <span style={{ color: "var(--foreground)" }}>Why Choose Us for</span>{" "}
                        <span style={{ color: "var(--accent-youtube-text)" }}>YouTube Marketing</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Maximize your video impact with a team that blends creative storytelling with performance data.
                    </p>
                </div>

                {/* Divider grid */}
                <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ backgroundColor: "var(--border-color)" }}>
                    {reasons.map(({ key, icon: Icon, title, description }) => (
                        <li
                            key={key}
                            className="group flex flex-col gap-4 px-1 py-6 sm:p-6 md:p-8"
                            style={{ backgroundColor: "var(--card-bg)" }}
                        >
                            <div
                                className="w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-200 group-hover:!bg-[#cc0000] group-hover:!text-white"
                                style={{ backgroundColor: "rgba(255, 0, 0, 0.12)", color: "var(--accent-youtube-text)" }}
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
