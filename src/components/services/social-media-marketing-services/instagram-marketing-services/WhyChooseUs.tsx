import type { ReactNode } from "react";
import {
    Award,
    UserCheck,
    Crown,
    ShieldCheck,
    Sparkles,
    Factory,
    Trophy,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Divider grid: no boxes, the 6 reasons split by 1px lines (the grid's own background shows through
// a 1px gap). 3x2 from lg, 2x3 from md, one column on phones; every layout fills its last row.
// Icons: Expertise = UserCheck (Zap is Process "Ad Deployment & Scaling"), Authoritativeness = Crown
// (TrendingUp is the Tech Stack "Growth Tools" row), Trustworthiness = ShieldCheck (transparency, as on Facebook),
// Industry-Specific = Factory, the industry icon of the Industry Solutions pill (Users is "Influencer Partnerships & UGC").
const linkClass = "text-[var(--accent-instagram-text)] hover:underline underline underline-offset-2";

const reasons: { icon: LucideIcon; title: string; description: ReactNode }[] = [
    {
        icon: Award,
        title: "Experience (E)",
        description: "Deep expertise in the digital space. We’ve seen the evolution from the first filter to the AI-driven 2026 algorithm.",
    },
    {
        icon: UserCheck,
        title: "Expertise (E)",
        description: "On-demand Instagram social media managers for hire who specialize in niche-specific growth and Reels production.",
    },
    {
        icon: Crown,
        title: "Authoritativeness (A)",
        description: <>Recognized leaders in <Link href="/services/social-media-marketing-services" className={linkClass}>Social Media Marketing</Link> with certifications from Meta Blueprint and a 95% success rate.</>,
    },
    {
        icon: ShieldCheck,
        title: "Trustworthiness (T)",
        description: "100% transparency with real-time dashboards. No vanity metrics - just ROI, CTR, and conversion data.",
    },
    {
        icon: Sparkles,
        title: "Trend Agility (2026)",
        description: "We stay ahead of algorithm changes and trending content formats to maximize your brand's reach.",
    },
    {
        icon: Factory,
        title: "Industry-Specific Elite",
        description: <>Custom blueprints for E-commerce, B2B, Luxury, and <Link href="/services/web-design-development/healthcare-portals" className={linkClass}>Healthcare</Link> industries that deliver precision targeting.</>,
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
                        style={{ backgroundColor: "rgba(225, 48, 108, 0.1)", borderColor: "rgba(225, 48, 108, 0.3)" }}
                    >
                        <Trophy className="w-4 h-4" style={{ color: "var(--accent-instagram-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-instagram-text)" }}>
                            Why Choose Us
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6">
                        <span style={{ color: "var(--foreground)" }}>Why Choose Us for</span>{" "}
                        <span style={{ color: "var(--accent-instagram-text)" }}>Instagram Marketing</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Partner with a team that understands Instagram and delivers real results.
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
                                className="w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-200 group-hover:!bg-[#c2185b] group-hover:!text-white"
                                style={{ backgroundColor: "rgba(225, 48, 108, 0.12)", color: "var(--accent-instagram-text)" }}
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
