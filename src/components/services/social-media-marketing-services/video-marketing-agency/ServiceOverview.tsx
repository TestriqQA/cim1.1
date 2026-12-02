import type { ReactNode } from "react";
import {
    PlayCircle,
    Search,
    Users,
    ShoppingBag,
    MonitorPlay,
    Smartphone,
    LayoutGrid,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Numbered list: 2 columns from lg, rows split by thin lines, no boxes. Phones: the number sits in the
// title row and the description takes the full width.
// Icon tiles use #cc0000 (white 5.9:1; YouTube red #FF0000 is only 4.0:1), hover #a30000.
const services: { key: string; icon: LucideIcon; title: ReactNode; description: ReactNode }[] = [
    {
        key: "ads",
        icon: PlayCircle,
        title: <Link href="/services/performance-marketing" className="hover:underline">YouTube Ads & PPC</Link>,
        description: "Expertly managed TrueView, Bumper, and In-stream ads. Rigorous A/B creative testing to maximize your ROAS.",
    },
    {
        // Search = SEO, same as the "SEO & Growth" Tech Stack row.
        key: "seo",
        icon: Search,
        title: <Link href="/services/seo-services" className="hover:underline">YouTube SEO Services</Link>,
        description: "Advanced video SEO beyond tags. Optimizing titles, descriptions, and transcripts for 2026 AI Overviews.",
    },
    {
        key: "b2b",
        icon: Users,
        title: "B2B Lead Generation",
        description: "Authority-building content and remarketing ads designed to nurture prospects through the buying cycle.",
    },
    {
        // ShoppingBag = ecommerce, same as the "Ecommerce & Retail" solution (was Clapperboard).
        key: "ecommerce",
        icon: ShoppingBag,
        title: <Link href="/services/web-design-development/ecommerce-development-company" className="hover:underline">Ecommerce Ads</Link>,
        description: "Direct-to-consumer shoppable ads leveraging YouTube bumper and TrueView for action formats.",
    },
    {
        key: "influencer",
        icon: MonitorPlay,
        title: <Link href="/services/social-media-marketing-services" className="hover:underline">Influencer Marketing</Link>,
        description: "Access our verified creator network. Talent identification, contract management, and ROI tracking.",
    },
    {
        // Smartphone = Shorts (vertical video), same as the "Shorts Ads" hero chip (was BarChart2).
        key: "shorts",
        icon: Smartphone,
        title: "Shorts Strategy",
        description: "High-retention frameworks for YouTube Shorts to drive viral growth and channel subscriptions.",
    },
];

export default function ServiceOverview() {
    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden transition-colors duration-300"
            style={{ backgroundColor: "var(--card-bg)" }}
        >
            <div className="mx-auto px-4 sm:px-6 md:px-12 xl:px-20 relative z-10">
                <div className="text-center mb-10 md:mb-12">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6"
                        style={{ backgroundColor: "rgba(255, 0, 0, 0.1)", borderColor: "rgba(255, 0, 0, 0.3)" }}
                    >
                        <LayoutGrid className="w-4 h-4" style={{ color: "var(--accent-youtube-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-youtube-text)" }}>Full-Funnel Excellence</span>
                    </div>
                    <h2
                        className="text-balance text-3xl md:text-5xl font-bold mb-6 leading-tight"
                        style={{ color: "var(--foreground)" }}
                    >
                        Comprehensive YouTube{" "}
                        <span style={{ color: "var(--accent-youtube-text)" }}>
                            Marketing Solutions
                        </span>
                    </h2>
                    <p
                        className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
                        style={{ color: "var(--secondary-text)" }}
                    >
                        End-to-end suite of YouTube video SEO and optimization services designed to maximize visibility and audience retention.
                    </p>
                </div>

                <ol className="grid lg:grid-cols-2 lg:gap-x-16 border-b lg:border-b-0" style={{ borderColor: "var(--border-color)" }}>
                    {services.map(({ key, icon: Icon, title, description }, idx) => (
                        <li
                            key={key}
                            className={`group grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-3 sm:flex sm:items-start sm:gap-6 py-6 md:py-8 border-t ${idx >= services.length - 2 ? "lg:border-b" : ""}`}
                            style={{ borderColor: "var(--border-color)" }}
                        >
                            <span
                                className="sm:w-14 shrink-0 text-2xl sm:text-4xl md:text-5xl font-bold leading-none tabular-nums transition-colors duration-200 group-hover:!text-[var(--accent-youtube-text)]"
                                style={{ color: "rgba(255, 0, 0, 0.35)" }}
                                aria-hidden="true"
                            >
                                {String(idx + 1).padStart(2, "0")}
                            </span>
                            <div className="contents sm:flex sm:flex-col sm:gap-3 sm:min-w-0">
                                <div className="flex items-center gap-3 min-w-0">
                                    <div
                                        className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-white transition-colors duration-200 group-hover:!bg-[#a30000]"
                                        style={{ backgroundColor: "#cc0000" }}
                                    >
                                        <Icon className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <h3
                                        className="text-balance text-lg md:text-xl font-bold leading-snug"
                                        style={{ color: "var(--foreground)" }}
                                    >
                                        {title}
                                    </h3>
                                </div>
                                <p className="col-span-2 text-sm sm:text-base leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                                    {description}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
