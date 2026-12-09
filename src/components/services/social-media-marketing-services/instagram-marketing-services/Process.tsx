import type { ReactNode } from "react";
import {
    Search,
    Target,
    Palette,
    Rocket,
    Zap,
    ChartPie,
    Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Vertical timeline. A line runs down the left on phones and down the middle from lg, where the steps
// alternate left / right and are staggered: each card spans 2 grid rows starting one row below the last,
// so it begins halfway down its neighbour instead of leaving half of every row empty. Each step's dot holds its icon on a dark shade of the step colour
// (white icon: magenta #c2185b 5.9:1, purple #9d2b6b 7.0:1, violet #6b2d96 8.6:1, orange #c2410c 5.2:1,
// indigo #3049c9 7.2:1, red #b91c1c 6.5:1). `color` is decorative (tints, hover border); text uses `text`.
// Step 6 icon: ChartPie = reporting (was RefreshCw, too close to the retargeting icon in Our Services).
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
        title: "Instagram Account Audit & Optimization",
        description: "We start with a deep dive into your current metrics and competitor landscape to identify high-ROI opportunities.",
        details: [
            "Profile performance audit",
            "Competitor aesthetic mapping",
            "Algorithm signal analysis",
            "Content gap discovery",
            "Conversion trap detection",
        ],
        duration: "Initial",
        color: "#E1306C",
        fill: "#c2185b",
        text: "var(--accent-instagram-text)",
        hoverBorder: "hover:!border-[#E1306C]",
    },
    {
        icon: Target,
        title: "Strategy & Hashtag Research",
        description: "Data-backed Instagram hashtag strategy and research services to bypass the noise and reach targeted niches.",
        details: [
            "Bespoke content pillars",
            "Niche hashtag blueprints",
            "Audience intent mapping",
            "A/B testing roadmap",
            "Growth trigger setup",
        ],
        duration: "Strategic",
        color: "#C13584",
        fill: "#9d2b6b",
        text: "var(--accent-violet-text)",
        hoverBorder: "hover:!border-[#C13584]",
    },
    {
        icon: Palette,
        title: "Content Production & Aesthetic Mapping",
        description: "Crafting the visual pillars of your brand through high-retention Reels, Stories, and carousel storytelling.",
        details: [
            "Viral-worthy Reels script",
            "Cohesive grid aesthetic",
            "Interactive Story assets",
            "High-ERO carousel design",
            "Trend-first video editing",
        ],
        duration: "Creative",
        color: "#833AB4",
        fill: "#6b2d96",
        text: "var(--accent-violet-text)",
        hoverBorder: "hover:!border-[#833AB4]",
    },
    {
        icon: Rocket,
        title: "Launch & Growth Management",
        description: "Instagram community management and engagement services to foster real connections and viral organic reach.",
        details: [
            "Peak-time publishing AI",
            "Active community engagement",
            "Influencer seeding",
            "UGC activation loops",
            "Comment ROI management",
        ],
        duration: "Growth",
        color: "#F77737",
        fill: "#c2410c",
        text: "var(--accent-orange-text)",
        hoverBorder: "hover:!border-[#F77737]",
    },
    {
        icon: Zap,
        title: "Ad Deployment & Scaling",
        description: <>Launching high-converting <Link href="/services/performance-marketing/meta-ads" className="text-[var(--accent-indigo-text)] hover:underline underline underline-offset-2">Instagram Advertising Services</Link> using Meta Pixel and CAPI for measurable ROI.</>,
        details: [
            "Full-funnel ad setup",
            "Retargeting loop build",
            "Creative hook testing",
            "CAPI event tracking",
            "Budget scaling optimization",
        ],
        duration: "Scaling",
        color: "#405DE6",
        fill: "#3049c9",
        text: "var(--accent-indigo-text)",
        hoverBorder: "hover:!border-[#405DE6]",
    },
    {
        icon: ChartPie,
        title: "Analyze, Report & Iterate",
        description: <>Monthly deep-dives into <Link href="/blog/data-analytics-insights-action" className="text-[var(--accent-red-text)] hover:underline underline underline-offset-2">ROI</Link>, CTR, and follower quality to ensure consistent exponential growth.</>,
        details: [
            "ROI & CTR performance deep-dive",
            "Follower quality analysis",
            "Algorithm update pivot",
            "Quarterly roadmap update",
            "Competitor move counter",
        ],
        duration: "Continuous",
        color: "#FD1D1D",
        fill: "#b91c1c",
        text: "var(--accent-red-text)",
        hoverBorder: "hover:!border-[#FD1D1D]",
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
                        style={{ backgroundColor: "rgba(225, 48, 108, 0.1)", borderColor: "rgba(225, 48, 108, 0.3)" }}
                    >
                        <Workflow className="w-4 h-4" style={{ color: "var(--accent-instagram-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-instagram-text)" }}>6-Step Framework</span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6">
                        <span style={{ color: "var(--foreground)" }}>Our Instagram</span>{" "}
                        <span style={{ color: "var(--accent-instagram-text)" }}>Process</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        A proven methodology to grow your Instagram presence and drive meaningful engagement.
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
            </div>
        </section>
    );
}
