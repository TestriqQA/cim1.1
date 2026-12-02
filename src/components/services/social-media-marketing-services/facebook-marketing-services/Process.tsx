import type { ReactNode } from "react";
import {
    Search,
    Target,
    Palette,
    Rocket,
    TrendingUp,
    ChartPie,
    RefreshCw,
    Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Vertical timeline. A line runs down the left on phones and down the middle from lg, where the steps
// alternate left / right and are staggered: each card spans 2 grid rows starting one row below the last,
// so it begins halfway down its neighbour instead of leaving half of every row empty. Each step's dot holds its icon on a dark shade of the step colour
// (white icon: Facebook blue #0a58ca 6.4:1, violet #6d28d9 7.1:1, pink #be185d 6.0:1, amber #b45309 5.0:1,
// green #047857 5.5:1, cyan #0e7490 5.4:1). `color` is decorative (tints, hover border); text uses `text`.
type Step = {
    icon: LucideIcon;
    title: string;
    description: ReactNode;
    details: ReactNode[];
    duration: string;
    color: string;
    fill: string;
    text: string;
    hoverBorder: string;
};

const steps: Step[] = [
    {
        icon: Search,
        title: "Account Audit & Research",
        description: "We begin with a comprehensive Facebook ads audit and optimization services session. We analyze your history, competitor strategies, and pixel health to identify 24-hour \"quick wins.\"",
        details: [
            "Technical pixel & CAPI audit",
            "Competitor ad library research",
            "Historical data mining",
            "Conversion gap analysis",
            "Quick-win optimization roadmap",
        ],
        duration: "Phase 1",
        color: "#1877F2",
        fill: "#0a58ca",
        text: "var(--accent-facebook-text)",
        hoverBorder: "hover:!border-[#1877F2]",
    },
    {
        icon: Target,
        title: "Strategy & Audience Building",
        description: <>We develop a custom <Link href="/services/social-media-marketing-services" className="text-[var(--accent-facebook-text)] hover:underline underline underline-offset-2">social media marketing strategy</Link> using Lookalike audience creation and specific interest clusters. We map out the full funnel from awareness to conversion.</>,
        details: [
            "TOFU/MOFU/BOFU funnel mapping",
            "Lookalike audience creation",
            "Interest cluster research",
            "Custom audience segmentation",
            "Budget scaling strategy",
        ],
        duration: "Phase 2",
        color: "#8B5CF6",
        fill: "#6d28d9",
        text: "var(--accent-violet-text)",
        hoverBorder: "hover:!border-[#8B5CF6]",
    },
    {
        icon: Palette,
        title: "Creative Development",
        description: <>Our designers provide professional <Link href="/services/web-design-development/branding-services" className="text-[var(--accent-pink-text)] hover:underline underline underline-offset-2">Facebook ad creative design services</Link>, crafting a mix of carousel ads and high-definition <Link href="/services/social-media-marketing-services/video-marketing-agency" className="text-[var(--accent-pink-text)] hover:underline underline underline-offset-2">video ads</Link> that stops the scroll.</>,
        details: [
            "Scroll-stopping video ads",
            "Carousel ads optimization",
            <Link href="/services/seo-services/seo-content-writing-services" className="hover:underline text-inherit" key="copywriting">High-conversion copywriting</Link>,
            "Dynamic creative testing",
            "Mobile-first design focus",
        ],
        duration: "Phase 3",
        color: "#EC4899",
        fill: "#be185d",
        text: "var(--accent-pink-text)",
        hoverBorder: "hover:!border-[#EC4899]",
    },
    {
        icon: Rocket,
        title: "Campaign Launch & Tracking",
        description: "We handle technical heavy lifting, including Facebook Pixel setup and tracking, CAPI integration, and event deduplication for precise ROI tracking.",
        details: [
            "Pixel & CAPI implementation",
            "Event tracking setup",
            "Campaign structure launch",
            "A/B test configuration",
            "Data accuracy verification",
        ],
        duration: "Phase 4",
        color: "#F59E0B",
        fill: "#b45309",
        text: "var(--accent-amber-text)",
        hoverBorder: "hover:!border-[#F59E0B]",
    },
    {
        // TrendingUp = scaling winners (BarChart3 already means "Advanced Analytics" in the hero).
        icon: TrendingUp,
        title: "Optimization & Scaling",
        description: <>Data leads the way. We monitor <Link href="/blog/data-analytics-insights-action" className="text-[var(--accent-green-text)] hover:underline underline underline-offset-2">Facebook ads reporting</Link> and analytics services daily, killing underperforming ads and aggressively scaling winners.</>,
        details: [
            "Daily performance monitoring",
            "Bid & budget optimization",
            "Creative refresh cycles",
            "Audience expansion scaling",
            "ROAS maximization",
        ],
        duration: "Phase 5",
        color: "#10B981",
        fill: "#047857",
        text: "var(--accent-green-text)",
        hoverBorder: "hover:!border-[#10B981]",
    },
    {
        // ChartPie = reporting, same as the Reporting row in the Tech Stack.
        icon: ChartPie,
        title: "Reporting & Iteration",
        description: "You receive transparent, bi-weekly reports. We iterate based on performance, refreshing creatives and refining audiences to ensure long-term health.",
        details: [
            "Bi-weekly transparency reports",
            "Real-time dashboard access",
            "Strategic growth iteration",
            "Market shift adaptation",
            "Meta algorithm alignment",
        ],
        duration: "Ongoing",
        color: "#06B6D4",
        fill: "#0e7490",
        text: "var(--accent-cyan-text)",
        hoverBorder: "hover:!border-[#06B6D4]",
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
                        style={{ backgroundColor: "rgba(24, 119, 242, 0.1)", borderColor: "rgba(24, 119, 242, 0.3)" }}
                    >
                        <Workflow className="w-4 h-4" style={{ color: "var(--accent-facebook-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-facebook-text)" }}>6-Step Framework</span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6">
                        <span style={{ color: "var(--foreground)" }}>Our Facebook Ads</span>{" "}
                        <span style={{ color: "var(--accent-facebook-text)" }}>Process</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        A proven 6-step methodology to launch, optimize, and scale profitable Facebook advertising campaigns.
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

                    {steps.map(({ icon: Icon, title, description, details, duration, color, fill, text, hoverBorder }, idx) => {
                        const right = idx % 2 === 1;
                        return (
                            <li
                                key={title}
                                className={`relative pl-10 sm:pl-14 pb-6 md:pb-8 last:pb-0 lg:pl-0 lg:row-span-2 ${right ? "lg:col-start-2" : "lg:col-start-1"}`}
                                style={{ gridRowStart: idx + 1 }}
                            >
                                {/* Dot with the step icon */}
                                <span
                                    className={`absolute left-0 top-5 w-8 h-8 sm:w-9 sm:h-9 rounded-full ${right ? "lg:left-[-58px]" : "lg:left-auto lg:right-[-58px]"} flex items-center justify-center text-white ring-4 ring-[var(--background)]`}
                                    style={{ backgroundColor: fill }}
                                    aria-hidden="true"
                                >
                                    <Icon className="w-4 h-4" />
                                </span>

                                <article
                                    className={`group p-4 sm:p-5 md:p-6 rounded-3xl border transition-colors duration-200 ${hoverBorder}`}
                                    style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--border-color)" }}
                                >
                                    <span
                                        className="inline-block px-3 py-1 mb-3 rounded-full text-xs font-semibold"
                                        style={{ backgroundColor: `${color}1A`, color: text }}
                                    >
                                        {duration}
                                    </span>
                                    <h3 className="text-lg md:text-xl font-bold leading-snug mb-2" style={{ color: "var(--foreground)" }}>
                                        {title}
                                    </h3>
                                    <p className="text-sm sm:text-base leading-relaxed mb-4" style={{ color: "var(--secondary-text)" }}>
                                        {description}
                                    </p>
                                    <ul className="flex flex-wrap gap-2">
                                        {details.map((detail, dIdx) => (
                                            <li
                                                key={dIdx}
                                                className="px-3 py-1 rounded-full text-xs sm:text-sm"
                                                style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}
                                            >
                                                {detail}
                                            </li>
                                        ))}
                                    </ul>
                                </article>
                            </li>
                        );
                    })}
                </ol>

                {/* Bottom note */}
                <div className="mt-10 md:mt-12 text-center">
                    <div
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border"
                        style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--border-color)" }}
                    >
                        <RefreshCw className="w-4 h-4 shrink-0" style={{ color: "var(--accent-facebook-text)" }} aria-hidden="true" />
                        <span className="text-sm" style={{ color: "var(--secondary-text)" }}>
                            Process iterates continuously based on performance data
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
