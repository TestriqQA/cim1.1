import type { ReactNode } from "react";
import {
    SearchCheck,
    Palette,
    LayoutDashboard,
    Rocket,
    ChartLine,
    RefreshCw,
    Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Vertical timeline. A line runs down the left on phones and down the middle from lg, where the steps
// alternate left / right and are staggered: each card spans 2 grid rows starting one row below the last,
// so it begins halfway down its neighbour instead of leaving half of every row empty. Each dot holds the step icon
// on the deep Pinterest red #c8001e (white 6.0:1); hover border Pinterest red #E60023. The steps have no
// points or durations, so the chip shows the step number.
// Icons: audit = SearchCheck (Search is "Pinterest SEO"), Visual Strategy = Palette (as "Design Tools"),
// Board Architecture = LayoutDashboard (Layers is the Tech Stack pill), tracking = ChartLine (as "Analytics").
type Step = {
    icon: LucideIcon;
    key: string;
    title: ReactNode;
    description: string;
};

const steps: Step[] = [
    {
        icon: SearchCheck,
        key: "audit",
        title: <Link href="/services/social-media-marketing-services" className="hover:underline">Pinterest Audit</Link>,
        description: "We analyze your current presence, competitor boards, and identify high-intent keyword opportunities.",
    },
    {
        icon: Palette,
        key: "visual-strategy",
        title: <Link href="/services/web-design-development/branding-services" className="hover:underline">Visual Strategy</Link>,
        description: "Developing pin designs, board themes, and a content calendar aligned with Pinterest trends.",
    },
    {
        icon: LayoutDashboard,
        key: "boards",
        title: <Link href="/services/seo-services" className="hover:underline">Board Architecture</Link>,
        description: "Creating SEO-optimized boards with strategic keyword placement for maximum discoverability.",
    },
    {
        icon: Rocket,
        key: "publishing",
        title: "Pin Publishing",
        description: "Fresh pin creation and strategic scheduling to maintain consistent visibility in feeds.",
    },
    {
        icon: ChartLine,
        key: "tracking",
        title: "Performance Tracking",
        description: "Monitoring impressions, saves, clicks, and conversions to measure campaign success.",
    },
    {
        icon: RefreshCw,
        key: "optimization",
        title: "Continuous Optimization",
        description: "Refining pin designs, testing new formats, and adapting to algorithm changes.",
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
                        style={{ backgroundColor: "rgba(230, 0, 35, 0.1)", borderColor: "rgba(230, 0, 35, 0.3)" }}
                    >
                        <Workflow className="w-4 h-4" style={{ color: "var(--accent-pinterest-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-pinterest-text)" }}>Our Process</span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Our Proven <span style={{ color: "var(--accent-pinterest-text)" }}>Process</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        A strategic framework to turn Pinterest browsers into loyal customers.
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

                    {steps.map(({ icon: Icon, key, title, description }, idx) => {
                        const right = idx % 2 === 1;
                        return (
                            <li
                                key={key}
                                className={`relative pl-10 sm:pl-14 pb-6 md:pb-8 last:pb-0 lg:pl-0 lg:row-span-2 ${right ? "lg:col-start-2" : "lg:col-start-1"}`}
                                style={{ gridRowStart: idx + 1 }}
                            >
                                {/* Dot with the step icon */}
                                <span
                                    className={`absolute left-0 top-5 w-8 h-8 sm:w-9 sm:h-9 rounded-full ${right ? "lg:left-[-58px]" : "lg:left-auto lg:right-[-58px]"} flex items-center justify-center text-white ring-4 ring-[var(--background)]`}
                                    style={{ backgroundColor: "#c8001e" }}
                                    aria-hidden="true"
                                >
                                    <Icon className="w-4 h-4" />
                                </span>

                                <article
                                    className="group p-4 sm:p-5 md:p-6 rounded-3xl border transition-colors duration-200 hover:!border-[#E60023]"
                                    style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--border-color)" }}
                                >
                                    <span
                                        className="inline-block px-3 py-1 mb-3 rounded-full text-xs font-semibold"
                                        style={{ backgroundColor: "rgba(230, 0, 35, 0.1)", color: "var(--accent-pinterest-text)" }}
                                    >
                                        Step {idx + 1}
                                    </span>
                                    <h3 className="text-lg md:text-xl font-bold leading-snug mb-2" style={{ color: "var(--foreground)" }}>
                                        {title}
                                    </h3>
                                    <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                                        {description}
                                    </p>
                                </article>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}
