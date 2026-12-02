import type { ReactNode } from "react";
import {
    ClipboardCheck,
    PenTool,
    Film,
    Rocket,
    FlaskConical,
    ChartPie,
    Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Vertical timeline. A line runs down the left on phones and down the middle from lg, where the steps
// alternate left / right and are staggered: each card spans 2 grid rows starting one row below the last,
// so it begins halfway down its neighbour instead of leaving half of every row empty. Each step's dot holds
// its icon on a dark shade of the step colour (white icon: YouTube red #cc0000 5.9:1, violet #6d28d9 7.1:1,
// pink #be185d 6.0:1, amber #b45309 5.0:1, green #047857 5.5:1, cyan #0e7490 5.4:1).
// `color` is decorative (tints, hover border); text uses `text`.
// Icons: audit = ClipboardCheck (Search means SEO on this page), testing = FlaskConical (was LineChart,
// the Tech Stack "Ads & Analytics" icon), reporting = ChartPie (was RefreshCcw).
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
        icon: ClipboardCheck,
        title: "Channel Audit & Strategy",
        description: "Deep-dive analysis of historical data, competitor gaps, and technical SEO hygiene for a 2026 Growth Roadmap.",
        details: [
            "2026 Growth Roadmap",
            "KW Gap Analysis",
            <Link key="tech-seo" href="/services/seo-services/technical-seo-services" className="hover:underline text-inherit">Technical SEO check</Link>,
            "Competitor audit",
            "Historical data review",
        ],
        duration: "Phase 1",
        color: "#FF0000",
        fill: "#cc0000",
        text: "var(--accent-youtube-text)",
        hoverBorder: "hover:!border-[#FF0000]",
    },
    {
        icon: PenTool,
        title: "Content & Scripting",
        description: <>Expert <Link href="/services/seo-services/seo-content-writing-services" className="text-[var(--accent-violet-text)] hover:underline underline underline-offset-2">YouTube video script</Link> writing weaving LSI keywords and EEAT signals for maximum retention.</>,
        details: [
            "Retention-hook design",
            "Conversion-focused CTAs",
            "LSI keyword weaving",
            "EEAT signal alignment",
            "Authority scripting",
        ],
        duration: "Phase 2",
        color: "#8B5CF6",
        fill: "#6d28d9",
        text: "var(--accent-violet-text)",
        hoverBorder: "hover:!border-[#8B5CF6]",
    },
    {
        icon: Film,
        title: "Production Support",
        description: "From professional production to high-CTR thumbnail design, matching your brand's authority.",
        details: [
            <Link key="thumbnails" href="/services/web-design-development/branding-services" className="hover:underline text-inherit">High-CTR thumbnails</Link>,
            "Production workflow",
            "Audio optimization",
            "Visual branding",
            "Quality assurance",
        ],
        duration: "Phase 3",
        color: "#EC4899",
        fill: "#be185d",
        text: "var(--accent-pink-text)",
        hoverBorder: "hover:!border-[#EC4899]",
    },
    {
        icon: Rocket,
        title: "Launch & Management",
        // "Discovery" ads were renamed In-feed video ads by Google in 2022.
        description: "Deployment across TrueView, In-stream, and In-feed with precision targeting based on first-party data.",
        details: [
            "TrueView setup",
            "In-stream ads",
            "In-feed campaign",
            "Precision targeting",
            "Account management",
        ],
        duration: "Phase 4",
        color: "#F59E0B",
        fill: "#b45309",
        text: "var(--accent-amber-text)",
        hoverBorder: "hover:!border-[#F59E0B]",
    },
    {
        icon: FlaskConical,
        title: "Optimization & Testing",
        description: "Continuous creative testing and bid optimization monitoring YouTube Analytics for real-time pivots.",
        details: [
            "A/B creative testing",
            "Bid optimization",
            "Real-time pivoting",
            "Analytics monitoring",
            "Performance scaling",
        ],
        duration: "Ongoing",
        color: "#10B981",
        fill: "#047857",
        text: "var(--accent-green-text)",
        hoverBorder: "hover:!border-[#10B981]",
    },
    {
        icon: ChartPie,
        title: "Reporting & ROI",
        description: "Transparent reporting via custom dashboards tracking every dollar from impression to conversion.",
        details: [
            "Custom Dashboards",
            "ROI tracking",
            "Transparency logs",
            "Strategy refinement",
            "Monthly reviews",
        ],
        duration: "Monthly",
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
                        style={{ backgroundColor: "rgba(255, 0, 0, 0.1)", borderColor: "rgba(255, 0, 0, 0.3)" }}
                    >
                        <Workflow className="w-4 h-4" style={{ color: "var(--accent-youtube-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-youtube-text)" }}>6-Step Growth Framework</span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6">
                        <span style={{ color: "var(--foreground)" }}>Our YouTube</span>{" "}
                        <span style={{ color: "var(--accent-youtube-text)" }}>Process</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        From ideation to execution, we handle every aspect of your YouTube marketing success.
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
