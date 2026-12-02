import Image from "next/image";
import Link from "next/link";
import { CalendarClock, ChartLine, Palette, Layers } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Category rows: every tool is visible (the old tabs hid 10 of 16). Tools with a logo file show it bare;
// `lightTile` logos are dark and nearly vanish on the dark theme, so they sit on a small white tile:
// Buffer (black disc) and Later (dark navy wordmark).
// Tailwind (the Pinterest scheduler) had the Tailwind CSS logo, a different product; no Tailwind app logo exists, so it shows an icon.
type Tool = { name: string; description: string; logo?: string; icon?: LucideIcon; link?: string; lightTile?: boolean };

const categories: { label: string; icon: LucideIcon; tools: Tool[] }[] = [
    {
        label: "Management",
        icon: CalendarClock,
        tools: [
            { name: "Pinterest Business", description: "Native Platform", logo: "/images/techstack_logos/Pinterest-logo.png" },
            { name: "Tailwind", description: "Smart Scheduler", icon: CalendarClock },
            { name: "Hootsuite", description: "Multi-Platform", logo: "/images/techstack_logos/Hootsuite-logo.png" },
            { name: "Buffer", description: "Publishing", logo: "/images/techstack_logos/Buffer-logo.webp", lightTile: true },
            { name: "Sprout Social", description: "Enterprise Suite", logo: "/images/techstack_logos/Sprout-Social-logo.png" },
            { name: "Later", description: "Visual Planning", logo: "/images/techstack_logos/Later-logo.png", lightTile: true },
        ],
    },
    {
        label: "Analytics",
        icon: ChartLine,
        tools: [
            { name: "Pinterest Analytics", description: "Native Insights", logo: "/images/techstack_logos/Pinterest-logo.png" },
            { name: "Google Analytics 4", description: "Traffic Tracking", logo: "/images/organic_growth_and_seo/google-analytics-logo.webp", link: "/services/seo-services/technical-seo-services" },
            { name: "Iconosquare", description: "Advanced Metrics", logo: "/images/techstack_logos/Iconosquare-logo.webp" },
            { name: "Pinterest Trends", description: "Trend Research", logo: "/images/techstack_logos/Pinterest-logo.png" },
        ],
    },
    {
        label: "Design Tools",
        icon: Palette,
        tools: [
            { name: "Canva Pro", description: "Pin Design", logo: "/images/brand-identity-design-logos/canva-logo.png", link: "/services/web-design-development/branding-services" },
            // Adobe replaced Creative Suite with Creative Cloud in 2013.
            { name: "Adobe Creative Cloud", description: "Pro Design", logo: "/images/ai_automation_logos/adobe-logo.png" },
            { name: "Figma", description: "Templates", logo: "/images/techstack_logos/figma-logo.svg" },
            // The product is written as one word.
            { name: "VistaCreate", description: "Quick Graphics", logo: "/images/techstack_logos/Vista-Create-logo.png" },
        ],
    },
];

export default function TechStack() {
    return (
        <section className="py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: "var(--card-bg)" }}>
            <div className="mx-auto px-4 sm:px-6 md:px-12 xl:px-20 relative z-10">
                {/* Header */}
                <div className="text-center mb-10 md:mb-12">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6"
                        style={{ backgroundColor: "rgba(230, 0, 35, 0.1)", borderColor: "rgba(230, 0, 35, 0.3)" }}
                    >
                        <Layers className="w-4 h-4" style={{ color: "var(--accent-pinterest-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-pinterest-text)" }}>Our Tech Stack</span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6">
                        <span style={{ color: "var(--foreground)" }}>Our Pinterest</span>{" "}
                        <span style={{ color: "var(--accent-pinterest-text)" }}>Tech Stack</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Industry-leading tools for scheduling, analytics, and pin creation.
                    </p>
                </div>

                {/* Category rows */}
                <div className="border-t" style={{ borderColor: "var(--border-color)" }}>
                    {categories.map(({ label, icon: CatIcon, tools }) => (
                        <div
                            key={label}
                            className="grid lg:grid-cols-[13rem_1fr] gap-4 lg:gap-10 py-6 md:py-8 border-b"
                            style={{ borderColor: "var(--border-color)" }}
                        >
                            <div className="flex items-center lg:items-start gap-3">
                                <div
                                    className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-white"
                                    style={{ backgroundColor: "#c8001e" }}
                                >
                                    <CatIcon className="w-5 h-5" aria-hidden="true" />
                                </div>
                                <h3 className="text-lg md:text-xl font-bold leading-snug lg:pt-1.5" style={{ color: "var(--foreground)" }}>
                                    {label}
                                </h3>
                            </div>

                            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                                {tools.map((tool) => (
                                    <li
                                        key={tool.name}
                                        className="group flex flex-col items-start sm:flex-row sm:items-center gap-2 sm:gap-3 p-3 rounded-2xl"
                                        style={{ backgroundColor: "var(--background)" }}
                                    >
                                        {tool.logo ? (
                                            <div className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${tool.lightTile ? "bg-white p-1.5" : ""}`}>
                                                <Image src={tool.logo} alt={tool.name} width={32} height={32} className="w-8 h-8 object-contain" />
                                            </div>
                                        ) : tool.icon ? (
                                            <div
                                                className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center transition-colors duration-200 group-hover:!bg-[#c8001e] group-hover:!text-white"
                                                style={{ backgroundColor: "rgba(230, 0, 35, 0.12)", color: "var(--accent-pinterest-text)" }}
                                            >
                                                <tool.icon className="w-5 h-5" aria-hidden="true" />
                                            </div>
                                        ) : null}
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
                                                {tool.link ? (
                                                    <Link href={tool.link} className="hover:underline hover:text-[var(--accent-pinterest-text)] transition-colors">
                                                        {tool.name}
                                                    </Link>
                                                ) : (
                                                    tool.name
                                                )}
                                            </p>
                                            <p className="text-xs" style={{ color: "var(--secondary-text)" }}>
                                                {tool.description}
                                            </p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
