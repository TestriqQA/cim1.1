import Image from "next/image";
import Link from "next/link";
import {
    Megaphone,
    ChartLine,
    Palette,
    Zap,
    ChartPie,
    Layers,
    Briefcase,
    Library,
    Eye,
    ShoppingBag,
    Crosshair,
    Server,
    FlaskConical,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Category rows: every tool is visible (the old tabs hid 24 of 30). Tools with a logo file show it bare;
// `lightTile` logos are dark and nearly vanish on the dark theme, so they sit on a small white tile.
// Meta's own tools without a logo file keep an icon.
type Tool = { name: string; description: string; logo?: string; icon?: LucideIcon; link?: string; lightTile?: boolean };

const categories: { label: string; icon: LucideIcon; tools: Tool[] }[] = [
    {
        label: "Ad Platforms",
        icon: Megaphone,
        tools: [
            { name: "Meta Ads Manager", description: "Campaign Management", logo: "/images/techstack_logos/Meta-Ads-Manager-logo.png" },
            { name: "Meta Business Suite", description: "Business Hub", icon: Briefcase },
            { name: "Ads Library", description: "Competitor Research", icon: Library },
            // Audience Insights removed: Meta retired the standalone tool in 2021 (moved into Business Suite).
            { name: "Creative Hub", description: "Ad Preview", icon: Eye },
            { name: "Commerce Manager", description: "E-commerce", icon: ShoppingBag },
        ],
    },
    {
        label: "Tracking & Analytics",
        icon: ChartLine,
        tools: [
            { name: "Meta Pixel", description: "Website Tracking", icon: Crosshair },
            { name: "Conversions API", description: "Server-Side", icon: Server },
            { name: "Google Analytics", description: "Web Analytics", logo: "/images/organic_growth_and_seo/google-analytics-logo.webp", link: "/services/seo-services/technical-seo-services" },
            { name: "Google Tag Manager", description: "Tag Management", logo: "/images/techstack_logos/google-tag-manager-logo.svg" },
            { name: "Hotjar", description: "Heatmaps", logo: "/images/techstack_logos/Hotjar-logo.png" },
            { name: "Segment", description: "Data Pipeline", logo: "/images/techstack_logos/Segment-logo.png" },
        ],
    },
    {
        label: "Creative Tools",
        icon: Palette,
        tools: [
            { name: "Figma", description: "Design Tool", logo: "/images/techstack_logos/figma-logo.svg" },
            { name: "Canva", description: "Quick Graphics", logo: "/images/brand-identity-design-logos/canva-logo.png", link: "/services/web-design-development/branding-services" },
            { name: "Adobe Creative", description: "Pro Suite", logo: "/images/ai_automation_logos/adobe-logo.png" },
            { name: "Capcut", description: "Video Editing", logo: "/images/techstack_logos/Capcut-logo.png" },
            { name: "Lottie", description: "Animations", logo: "/images/techstack_logos/Lottie-logo.webp" },
            { name: "Unsplash", description: "Stock Images", logo: "/images/techstack_logos/Unsplash-logo.png", lightTile: true },
        ],
    },
    {
        label: "Automation",
        icon: Zap,
        tools: [
            { name: "Zapier", description: "Workflow Automation", logo: "/images/ai_automation_logos/zapier-logo.svg", link: "/services/ai-workflows-automations-services" },
            { name: "Make", description: "Integrations", logo: "/images/ai_automation_logos/make-logo.png", link: "/services/ai-workflows-automations-services", lightTile: true },
            // Revealbot rebranded as Bïrch in 2024.
            { name: "Bïrch (Revealbot)", description: "Ad Automation", logo: "/images/techstack_logos/Revealbot-logo.avif" },
            { name: "AdEspresso", description: "A/B Testing", icon: FlaskConical },
            { name: "Madgicx", description: "AI Optimization", logo: "/images/techstack_logos/Madgicx-logo.png", lightTile: true },
            { name: "Smartly.io", description: "Creative AI", logo: "/images/techstack_logos/Smartlyio-logo.png" },
        ],
    },
    {
        label: "Reporting",
        icon: ChartPie,
        tools: [
            // Google renamed Data Studio to Looker Studio in 2022.
            { name: "Looker Studio", description: "Reporting", logo: "/images/techstack_logos/Google-Looker-Studio-logo.svg" },
            { name: "Supermetrics", description: "Data Pull", logo: "/images/techstack_logos/Supermetrics-logo.jpg" },
            { name: "Triple Whale", description: "Attribution", logo: "/images/techstack_logos/triple-whale-logo.png" },
            { name: "Northbeam", description: "Analytics", logo: "/images/techstack_logos/Northbeam-logo.png", lightTile: true },
            { name: "Slack", description: "Notifications", logo: "/images/techstack_logos/slack-logo.svg" },
            { name: "Notion", description: "Documentation", logo: "/images/techstack_logos/Notion-logo.png", lightTile: true },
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
                        style={{ backgroundColor: "rgba(24, 119, 242, 0.1)", borderColor: "rgba(24, 119, 242, 0.3)" }}
                    >
                        <Layers className="w-4 h-4" style={{ color: "var(--accent-facebook-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-facebook-text)" }}>Our Tech Stack</span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6">
                        <span style={{ color: "var(--foreground)" }}>Our Facebook Ads</span>{" "}
                        <span style={{ color: "var(--accent-facebook-text)" }}>Tech Stack</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Industry-leading tools and platforms we use to manage and optimize your Facebook advertising campaigns.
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
                                    style={{ backgroundColor: "#0a58ca" }}
                                >
                                    <CatIcon className="w-5 h-5" aria-hidden="true" />
                                </div>
                                <h3 className="text-lg md:text-xl font-bold leading-snug lg:pt-1.5" style={{ color: "var(--foreground)" }}>
                                    {label}
                                </h3>
                            </div>

                            <ul className="grid grid-cols-2 sm:grid-cols-3 auto-rows-fr gap-2 sm:gap-3">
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
                                                className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center transition-colors duration-200 group-hover:!bg-[#0a58ca] group-hover:!text-white"
                                                style={{ backgroundColor: "rgba(24, 119, 242, 0.12)", color: "var(--accent-facebook-text)" }}
                                            >
                                                <tool.icon className="w-5 h-5" aria-hidden="true" />
                                            </div>
                                        ) : null}
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
                                                {tool.link ? (
                                                    <Link href={tool.link} className="hover:underline hover:text-[var(--accent-facebook-text)] transition-colors">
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
