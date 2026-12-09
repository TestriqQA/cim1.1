import type { ReactNode } from "react";
import {
    Megaphone,
    Magnet,
    Mail,
    Lightbulb,
    IdCard,
    BarChart3,
    LayoutGrid,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Numbered list: 2 columns from lg, rows split by thin lines, no boxes. Phones: the number sits in the
// title row and the description takes the full width.
// Icon tiles use LinkedIn blue #0a66c2 (white 5.7:1), hover #084e96 (8.3:1).
const services: { icon: LucideIcon; title: string; description: ReactNode }[] = [
    {
        // Megaphone = running ads (Target is Process "Strategy Development").
        icon: Megaphone,
        title: "LinkedIn Ads Management",
        description: <>Our LinkedIn advertising agency specialists manage full-funnel campaigns including Sponsored Content, InMail, and <Link href="/services/performance-marketing/youtube-ads" className="text-[var(--accent-linkedin-text)] hover:underline underline underline-offset-2">Video Ads</Link>. We leverage LinkedIn Campaign Manager expertise to optimize bidding and creative for maximum ROI.</>,
    },
    {
        // Magnet = lead capture, same as the hero's "B2B Leads" tile.
        icon: Magnet,
        title: "LinkedIn Lead Generation Services",
        // "friction-less" typo fixed to "frictionless".
        description: "Generate high-intent B2B leads directly through LinkedIn Lead Gen Forms and frictionless conversion paths. We focus on high-ticket decision-makers, reducing CPL while increasing lead quality.",
    },
    {
        // Mail = InMail, same as the hero's "InMail" chip.
        icon: Mail,
        title: "Personalized InMail & Message Ads",
        description: "Break through the noise with LinkedIn message ads campaign management. We craft hyper-personalized direct messaging that speaks directly to the pain points of C-suite executives.",
    },
    {
        // Lightbulb = thought leadership, same as the hero's "Thought Leadership" tile.
        icon: Lightbulb,
        title: "B2B Content Marketing & Thought Leadership",
        description: <>Establish dominance with a LinkedIn <Link href="/services/seo-services/seo-content-writing-services" className="text-[var(--accent-linkedin-text)] hover:underline underline underline-offset-2">content marketing strategy</Link> for businesses. From newsletters to LinkedIn Live, we turn your executives into industry thought leaders. Between posts, our free <Link href="/products/chimegenius-ai-pro" className="text-[var(--accent-linkedin-text)] hover:underline underline underline-offset-2">LinkedIn comment generator</Link>, ChimeGenius AI Pro, drafts comments you edit before posting.</>,
    },
    {
        // IdCard = profile / company page (was Megaphone, now used for ads).
        icon: IdCard,
        title: "LinkedIn Company Page Optimization",
        description: "Transform your profile with professional LinkedIn profile optimization for executives and full-scale LinkedIn company page management services. We ensure your brand looks premium and authoritative.",
    },
    {
        // BarChart3 = analytics, same as the Tech Stack "Analytics" row.
        icon: BarChart3,
        title: "ROI Tracking & Analytics",
        description: <>Navigate your growth with <Link href="/services/performance-marketing/linkedin-ads" className="text-[var(--accent-linkedin-text)] hover:underline underline underline-offset-2">LinkedIn ads reporting</Link> and ROI tracking. We set up LinkedIn Insight Tags and Matched Audiences to provide 100% transparency on every dollar spent.</>,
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
                        style={{ backgroundColor: "rgba(10, 102, 194, 0.1)", borderColor: "rgba(10, 102, 194, 0.3)" }}
                    >
                        <LayoutGrid className="w-4 h-4" style={{ color: "var(--accent-linkedin-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-linkedin-text)" }}>Our Services</span>
                    </div>
                    <h2
                        className="text-balance text-3xl md:text-5xl font-bold mb-6 leading-tight"
                        style={{ color: "var(--foreground)" }}
                    >
                        LinkedIn{" "}
                        <span style={{ color: "var(--accent-linkedin-text)" }}>
                            Marketing
                        </span>{" "}
                        Services
                    </h2>
                    <p
                        className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
                        style={{ color: "var(--secondary-text)" }}
                    >
                        Comprehensive LinkedIn marketing solutions to generate high-intent B2B leads and establish global industry authority.
                    </p>
                </div>

                <ol className="grid lg:grid-cols-2 lg:gap-x-16 border-b lg:border-b-0" style={{ borderColor: "var(--border-color)" }}>
                    {services.map(({ icon: Icon, title, description }, idx) => (
                        <li
                            key={title}
                            className={`group grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-3 sm:flex sm:items-start sm:gap-6 py-6 md:py-8 border-t ${idx >= services.length - 2 ? "lg:border-b" : ""}`}
                            style={{ borderColor: "var(--border-color)" }}
                        >
                            <span
                                className="sm:w-14 shrink-0 text-2xl sm:text-4xl md:text-5xl font-bold leading-none tabular-nums transition-colors duration-200 group-hover:!text-[var(--accent-linkedin-text)]"
                                style={{ color: "rgba(10, 102, 194, 0.35)" }}
                                aria-hidden="true"
                            >
                                {String(idx + 1).padStart(2, "0")}
                            </span>
                            <div className="contents sm:flex sm:flex-col sm:gap-3 sm:min-w-0">
                                <div className="flex items-center gap-3 min-w-0">
                                    <div
                                        className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-white transition-colors duration-200 group-hover:!bg-[#084e96]"
                                        style={{ backgroundColor: "#0a66c2" }}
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
