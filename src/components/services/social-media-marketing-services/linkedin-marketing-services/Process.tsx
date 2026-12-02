import type { ReactNode } from "react";
import {
    Search,
    Target,
    Palette,
    Rocket,
    BrainCircuit,
    ChartPie,
    Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Vertical timeline. A line runs down the left on phones and down the middle from lg, where the steps
// alternate left / right and are staggered: each card spans 2 grid rows starting one row below the last,
// so it begins halfway down its neighbour instead of leaving half of every row empty. Each step's dot holds its icon on a dark shade of the step colour
// (white icon: LinkedIn blue #0a66c2 5.7:1, violet #6d28d9 7.1:1, pink #be185d 6.0:1, amber #b45309 5.0:1,
// green #047857 5.5:1, cyan #0e7490 5.4:1). `color` is decorative (tints, hover border); text uses `text`.
// The old file also held an unused second step list; only the list that was rendered is kept.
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
        title: "Account & Audience Audit",
        description: "Deep-dive LinkedIn ads audit to find wasted spend and growth opportunities.",
        details: [
            "Company profile audit",
            "Wasted spend analysis",
            "Audience segmentation",
            "Competitor benchmarking",
            "Growth mapping",
        ],
        duration: "Week 1",
        color: "#0A66C2",
        fill: "#0a66c2",
        text: "var(--accent-linkedin-text)",
        hoverBorder: "hover:!border-[#0A66C2]",
    },
    {
        icon: Target,
        title: "Strategy Development",
        description: "Crafting a comprehensive Account Based Marketing (ABM) roadmap.",
        details: [
            "ABM strategy design",
            "Lead funnel mapping",
            "Budget optimization",
            "Target account lists",
            "KPI framework",
        ],
        duration: "Week 2",
        color: "#8B5CF6",
        fill: "#6d28d9",
        text: "var(--accent-violet-text)",
        hoverBorder: "hover:!border-[#8B5CF6]",
    },
    {
        icon: Palette,
        title: "Creative & Copy Excellence",
        description: <><Link href="/services/web-design-development/branding-services" className="text-[var(--accent-pink-text)] hover:underline underline underline-offset-2">Ad Creative</Link> - Developing high-CTR LinkedIn sponsored content and visuals.</>,
        details: [
            "Persuasive ad copy",
            "Visual asset creation",
            "Ad format selection",
            "Lead gen form design",
            "A/B test planning",
        ],
        duration: "Week 2-3",
        color: "#EC4899",
        fill: "#be185d",
        text: "var(--accent-pink-text)",
        hoverBorder: "hover:!border-[#EC4899]",
    },
    {
        icon: Rocket,
        title: "Campaign Launch",
        description: "Multi-variant testing and LinkedIn Matched Audiences setup.",
        details: [
            "Technical tracking setup",
            "Matched audiences",
            "Campaign structure",
            "Direct outreach launch",
            "Insight tag validation",
        ],
        duration: "Week 3",
        color: "#F59E0B",
        fill: "#b45309",
        text: "var(--accent-amber-text)",
        hoverBorder: "hover:!border-[#F59E0B]",
    },
    {
        // BrainCircuit = AI-driven (Zap is the Tech Stack "Automation" row).
        icon: BrainCircuit,
        title: "AI-Driven Optimization",
        description: "Continuous LinkedIn dynamic ads optimization for lower CPL.",
        details: [
            "AI bidding management",
            "Dynamic ad iterations",
            "Real-time adjustments",
            <Link key="conv-opt" href="/services/performance-marketing" className="hover:underline text-inherit">Conversion optimization</Link>,
            "Lead quality filtering",
        ],
        duration: "Ongoing",
        color: "#10B981",
        fill: "#047857",
        text: "var(--accent-green-text)",
        hoverBorder: "hover:!border-[#10B981]",
    },
    {
        // ChartPie = reporting (BarChart3 is "ROI Tracking & Analytics" and the Tech Stack "Analytics" row).
        icon: ChartPie,
        title: "Scaling & ROI Reporting",
        description: "Bi-weekly deep dives into performance and revenue growth.",
        details: [
            "ROI tracking reports",
            "Executive deep-dives",
            "Budget scaling strategy",
            "New market expansion",
            "Quarterly roadmaps",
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
                        style={{ backgroundColor: "rgba(10, 102, 194, 0.1)", borderColor: "rgba(10, 102, 194, 0.3)" }}
                    >
                        <Workflow className="w-4 h-4" style={{ color: "var(--accent-linkedin-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-linkedin-text)" }}>6-Step Framework</span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6">
                        <span style={{ color: "var(--foreground)" }}>Our LinkedIn</span>{" "}
                        <span style={{ color: "var(--accent-linkedin-text)" }}>Marketing Process</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        A proven, data-backed methodology to dominate the B2B landscape.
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
