import type { ReactNode } from "react";
import {
    MessageSquare,
    Hash,
    Megaphone,
    Users,
    TrendingUp,
    ShieldAlert,
    LayoutGrid,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Numbered list (as on the approved Facebook page): 2 columns from lg, rows split by thin lines, no boxes.
// Phones: the number sits in the title row and the description takes the full width.
// Black and white page (X logo): icon tiles are var(--foreground) with var(--background) icons, hover 85%.
const linkClass = "text-[var(--foreground)] hover:underline underline underline-offset-2";

const services: { icon: LucideIcon; key: string; title: ReactNode; description: ReactNode }[] = [
    {
        icon: Megaphone,
        key: "ads",
        title: "X Advertising & Twitter Ads Management",
        description: <>ROI-driven <Link href="/services/performance-marketing" className={linkClass}>Twitter ads management</Link> including promoted tweets, <Link href="/services/social-media-marketing-services/video-marketing-agency" className={linkClass}>X video ads</Link>, and <Link href="/services/seo-services/technical-seo-services" className={linkClass}>Twitter conversion tracking</Link> setup.</>,
    },
    {
        icon: MessageSquare,
        key: "account",
        title: "Professional X Account Management",
        description: <>Comprehensive <Link href="/services/social-media-marketing-services" className={linkClass}>X channel audit</Link> and strategy with technical X profile optimization for maximum business authority.</>,
    },
    {
        icon: Users,
        key: "influencer",
        title: <Link href="/services/social-media-marketing-services" className="hover:underline text-inherit">Influencer Marketing & Community</Link>,
        description: "Connecting brands with niche leaders for X algorithm visibility optimization and active community management.",
    },
    {
        icon: TrendingUp,
        key: "trends",
        title: "Real-Time Trend Jacking",
        description: "24/7 monitoring to insert your brand into viral moments through strategic X trend hijacking marketing.",
    },
    {
        icon: Hash,
        key: "viral",
        title: "Viral Marketing Strategy",
        description: "Engineering strategic threads and hashtag optimization to gain massive reach without the premium price tag.",
    },
    {
        icon: ShieldAlert,
        key: "pr",
        title: "PR & Crisis Management",
        description: "Protecting brand integrity with proactive crisis management and authoritative real-time engagement services.",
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
                        style={{
                            backgroundColor: "color-mix(in srgb, var(--foreground) 8%, transparent)",
                            borderColor: "color-mix(in srgb, var(--foreground) 22%, transparent)",
                        }}
                    >
                        <LayoutGrid className="w-4 h-4" style={{ color: "var(--foreground)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>Our Services</span>
                    </div>
                    <h2
                        className="text-balance text-3xl md:text-5xl font-bold mb-6 leading-tight"
                        style={{ color: "var(--foreground)" }}
                    >
                        X (Twitter) Marketing Services
                    </h2>
                    <p
                        className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
                        style={{ color: "var(--secondary-text)" }}
                    >
                        Comprehensive strategies to build authority, drive conversations, and convert followers on X.
                    </p>
                </div>

                <ol className="grid lg:grid-cols-2 lg:gap-x-16 border-b lg:border-b-0" style={{ borderColor: "var(--border-color)" }}>
                    {services.map(({ icon: Icon, key, title, description }, idx) => (
                        <li
                            key={key}
                            className={`group grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-3 sm:flex sm:items-start sm:gap-6 py-6 md:py-8 border-t ${idx >= services.length - 2 ? "lg:border-b" : ""}`}
                            style={{ borderColor: "var(--border-color)" }}
                        >
                            <span
                                className="sm:w-14 shrink-0 text-2xl sm:text-4xl md:text-5xl font-bold leading-none tabular-nums transition-colors duration-200 group-hover:!text-[var(--foreground)]"
                                style={{ color: "color-mix(in srgb, var(--foreground) 35%, transparent)" }}
                                aria-hidden="true"
                            >
                                {String(idx + 1).padStart(2, "0")}
                            </span>
                            <div className="contents sm:flex sm:flex-col sm:gap-3 sm:min-w-0">
                                <div className="flex items-center gap-3 min-w-0">
                                    <div className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center transition-colors duration-200 bg-[var(--foreground)] text-[var(--background)] group-hover:bg-[color-mix(in_srgb,var(--foreground)_85%,var(--background))]">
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
