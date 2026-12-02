import Image from "next/image";
import Link from "next/link";
import { ChartLine, Film, Search, Palette, Layers } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Category rows: every tool is visible (the old tabs hid 18 of 24). Logos show bare;
// `lightTile` logos are dark and nearly vanish on the dark theme, so they sit on a small white tile.
// Category icons match the same meaning elsewhere on the page: Film = video production (Process
// "Production Support"), Search = SEO ("YouTube SEO Services").
type Tool = { name: string; description: string; logo: string; link?: string; lightTile?: boolean };

const categories: { label: string; icon: LucideIcon; tools: Tool[] }[] = [
    {
        label: "Ads & Analytics",
        icon: ChartLine,
        tools: [
            { name: "Google Ads", description: "Ad Management", logo: "/images/performance-marketing-logos/google-ads-logo.svg", link: "/services/performance-marketing/google-ads" },
            { name: "YouTube Analytics", description: "Native Data", logo: "/images/performance-marketing-logos/youtube-ads-logo.png" },
            { name: "Google Analytics 4", description: "Cross-Platform", logo: "/images/organic_growth_and_seo/google-analytics-logo.webp", link: "/services/seo-services/technical-seo-services" },
            { name: "Google Tag Manager", description: "Tracking", logo: "/images/techstack_logos/google-tag-manager-logo.svg" },
            // Looker Studio logo (was the Looker logo, a different Google product).
            { name: "Looker Studio", description: "Reporting", logo: "/images/techstack_logos/Google-Looker-Studio-logo.svg" },
            { name: "Supermetrics", description: "Data Integration", logo: "/images/techstack_logos/Supermetrics-logo.jpg" },
        ],
    },
    {
        label: "Video Production",
        icon: Film,
        tools: [
            // Own app logos (were the generic Adobe "A").
            { name: "Adobe Premiere", description: "Pro Editing", logo: "/images/techstack_logos/Adobe-Premiere-logo.png" },
            { name: "Final Cut Pro", description: "Mac Editing", logo: "/images/techstack_logos/Final-Cut-Pro-logo.png" },
            { name: "DaVinci Resolve", description: "Color Grading", logo: "/images/techstack_logos/DaVinci-Resolve-logo.png" },
            { name: "After Effects", description: "Motion Graphics", logo: "/images/brand-identity-design-logos/Adobe_After_Effects_logo.png" },
            { name: "CapCut", description: "Shorts Editing", logo: "/images/techstack_logos/Capcut-logo.png" },
            { name: "Envato Elements", description: "Stock Assets", logo: "/images/techstack_logos/Envato-Elements-logo.jpg" },
        ],
    },
    {
        label: "SEO & Growth",
        icon: Search,
        tools: [
            { name: "TubeBuddy", description: "Channel Growth", logo: "/images/techstack_logos/TubeBuddy-logo.jpg" },
            // The brand writes its name "vidIQ".
            { name: "vidIQ", description: "Video SEO", logo: "/images/techstack_logos/VidIQ-logo.png" },
            { name: "Social Blade", description: "Competitor Stats", logo: "/images/techstack_logos/Social-Blade-logo.jpg" },
            { name: "Google Trends", description: "Topic Research", logo: "/images/techstack_logos/Google-Trends-logo.jpg" },
            { name: "Ahrefs", description: "Keyword Research", logo: "/images/organic_growth_and_seo/Ahrefs-logo.png", link: "/services/seo-services" },
            { name: "SEMrush", description: "Market Insights", logo: "/images/organic_growth_and_seo/semrush-logo.png", link: "/services/seo-services" },
        ],
    },
    {
        label: "Creative Design",
        icon: Palette,
        tools: [
            { name: "Canva Pro", description: "Thumbnails", logo: "/images/brand-identity-design-logos/canva-logo.png", link: "/services/web-design-development/branding-services" },
            { name: "Photoshop", description: "Pro Graphics", logo: "/images/brand-identity-design-logos/Adobe_Photoshop_logo.png" },
            { name: "Figma", description: "UI Design", logo: "/images/techstack_logos/figma-logo.svg" },
            // Black line-art boat: nearly invisible on the dark theme.
            { name: "Midjourney", description: "AI Art", logo: "/images/techstack_logos/Midjourney-logo.png", lightTile: true },
            { name: "DALL-E 3", description: "AI Generation", logo: "/images/techstack_logos/OpenAI-logo.png" },
            { name: "Adobe Express", description: "Quick Design", logo: "/images/ai_automation_logos/adobe-logo.png" },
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
                        style={{ backgroundColor: "rgba(255, 0, 0, 0.1)", borderColor: "rgba(255, 0, 0, 0.3)" }}
                    >
                        <Layers className="w-4 h-4" style={{ color: "var(--accent-youtube-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-youtube-text)" }}>Our Tech Stack</span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6">
                        <span style={{ color: "var(--foreground)" }}>Our YouTube</span>{" "}
                        <span style={{ color: "var(--accent-youtube-text)" }}>Tech Stack</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Cutting-edge tools for video production, ad management, and channel optimization.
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
                                    style={{ backgroundColor: "#cc0000" }}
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
                                        className="flex flex-col items-start sm:flex-row sm:items-center gap-2 sm:gap-3 p-3 rounded-2xl"
                                        style={{ backgroundColor: "var(--background)" }}
                                    >
                                        <div className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${tool.lightTile ? "bg-white p-1.5" : ""}`}>
                                            <Image src={tool.logo} alt={tool.name} width={32} height={32} className="w-8 h-8 object-contain" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
                                                {tool.link ? (
                                                    <Link href={tool.link} className="hover:underline hover:text-[var(--accent-youtube-text)] transition-colors">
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
