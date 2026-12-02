import Image from "next/image";
import Link from "next/link";
import { SlidersHorizontal, ChartLine, Palette, Layers } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Category rows (as on the approved Facebook page): every tool is visible (the old tabs hid 2 of 3 groups).
// `lightTile` logos are dark and nearly vanish on the dark theme, so they sit on a small white tile:
// the X logo (a black disc on a transparent ground), Buffer (same), CapCut (a black mark on its own white square).
// Adobe Photoshop now uses the Photoshop logo file instead of the generic Adobe one.
type Tool = { name: string; description: string; logo: string; link?: string; lightTile?: boolean };

const X_LOGO = "/images/techstack_logos/X-logo-hero-image.png";

const categories: { label: string; icon: LucideIcon; tools: Tool[] }[] = [
    {
        label: "Management",
        icon: SlidersHorizontal,
        tools: [
            { name: "X Pro (TweetDeck)", description: "Power User Suite", logo: X_LOGO, lightTile: true },
            { name: "Hootsuite", description: "Scheduling & Unified Messaging", logo: "/images/techstack_logos/Hootsuite-logo.png" },
            { name: "Buffer", description: "Cross-Platform Publishing", logo: "/images/techstack_logos/Buffer-logo.webp", lightTile: true },
            { name: "Sprout Social", description: "Enterprise-grade CRM", logo: "/images/techstack_logos/Sprout-Social-logo.png" },
            { name: "Typefully", description: "Advanced Thread Writing", logo: "/images/techstack_logos/Typefully-logo.jpg" },
            { name: "Salesforce", description: "CRM Integration", logo: "/images/techstack_logos/Salesforce-logo.png" },
        ],
    },
    {
        label: "Analytics",
        icon: ChartLine,
        tools: [
            { name: "X Campaign Manager", description: "Deep-Dive Ads Analytics", logo: X_LOGO, lightTile: true },
            { name: "X Analytics", description: "Native Performance Metrics", logo: X_LOGO, lightTile: true },
            { name: "Audiense", description: "Audience Intelligence", logo: "/images/techstack_logos/Audiense-logo.png" },
            { name: "Brandwatch", description: "Social Listening", logo: "/images/techstack_logos/Brandwatch-logo.jpg" },
            { name: "Google Analytics 4", description: "Conversion Tracking", logo: "/images/organic_growth_and_seo/google-analytics-logo.webp" },
        ],
    },
    {
        label: "Content Creation",
        icon: Palette,
        tools: [
            { name: "Canva Pro", description: "Visual Design", logo: "/images/brand-identity-design-logos/canva-logo.png" },
            { name: "Adobe Photoshop", description: "Pro Visuals", logo: "/images/brand-identity-design-logos/Adobe_Photoshop_logo.png" },
            { name: "CapCut", description: "X Video Ads Editing", logo: "/images/techstack_logos/Capcut-logo.png", lightTile: true },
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
                        style={{
                            backgroundColor: "color-mix(in srgb, var(--foreground) 8%, transparent)",
                            borderColor: "color-mix(in srgb, var(--foreground) 22%, transparent)",
                        }}
                    >
                        <Layers className="w-4 h-4" style={{ color: "var(--foreground)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>Our Tech Stack</span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Our X Tech Stack
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Tools that power real-time engagement and data-driven growth.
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
                                <div className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-[var(--foreground)] text-[var(--background)]">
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
                                        className="flex flex-col items-start sm:flex-row sm:items-center gap-2 sm:gap-3 p-3 rounded-2xl"
                                        style={{ backgroundColor: "var(--background)" }}
                                    >
                                        <div className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${tool.lightTile ? "bg-white p-1.5" : ""}`}>
                                            <Image src={tool.logo} alt={tool.name} width={32} height={32} className="w-8 h-8 object-contain" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
                                                {tool.link ? (
                                                    <Link href={tool.link} className="hover:underline transition-colors">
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
