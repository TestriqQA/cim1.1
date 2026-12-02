import Image from "next/image";
import Link from "next/link";
import {
    Clapperboard,
    CalendarClock,
    ChartLine,
    PenTool,
    TrendingUp,
    ChartColumn,
    Layers,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Category rows: every tool is visible (the old tabs hid 24 of 30). Tools with a logo file show it bare;
// `lightTile` logos are black or very dark and nearly vanish on the dark theme, so they sit on a small white tile.
// Instagram Insights has no logo file and keeps an icon.
type Tool = { name: string; description: string; logo?: string; icon?: LucideIcon; link?: string; lightTile?: boolean };

const categories: { label: string; icon: LucideIcon; tools: Tool[] }[] = [
    {
        label: "Content Creation",
        icon: Clapperboard,
        tools: [
            { name: "Capcut", description: "Video Editing", logo: "/images/techstack_logos/Capcut-logo.png", lightTile: true },
            { name: "InShot", description: "Mobile Editing", logo: "/images/techstack_logos/InShot-logo.png" },
            { name: "Canva", description: "Graphics Design", logo: "/images/brand-identity-design-logos/canva-logo.png", link: "/services/web-design-development/branding-services" },
            // Uses the Premiere Pro logo file (was the generic Adobe logo).
            { name: "Adobe Premiere", description: "Pro Video", logo: "/images/techstack_logos/Adobe-Premiere-logo.png" },
            { name: "Lightroom", description: "Photo Editing", logo: "/images/techstack_logos/Lightroom-logo.png" },
            { name: "Unfold", description: "Story Templates", logo: "/images/techstack_logos/Unfold-logo.jpg", lightTile: true },
        ],
    },
    {
        label: "Scheduling",
        icon: CalendarClock,
        tools: [
            { name: "Later", description: "Visual Planner", logo: "/images/techstack_logos/Later-logo.png", lightTile: true },
            { name: "Hootsuite", description: "Social Management", logo: "/images/techstack_logos/Hootsuite-logo.png" },
            { name: "Buffer", description: "Scheduling", logo: "/images/techstack_logos/Buffer-logo.webp", lightTile: true },
            { name: "Planoly", description: "Instagram Focus", logo: "/images/techstack_logos/Planoly-logo.jpg" },
            // Was "Creator Studio": Meta retired it and moved its publishing tools into Meta Business Suite.
            { name: "Meta Business Suite", description: "Meta Native", logo: "/images/performance-marketing-logos/meta-ads-logo.png" },
            { name: "Sprout Social", description: "Enterprise", logo: "/images/techstack_logos/Sprout-Social-logo.png" },
        ],
    },
    {
        label: "Analytics",
        icon: ChartLine,
        tools: [
            { name: "Instagram Insights", description: "Native Analytics", icon: ChartColumn },
            { name: "Iconosquare", description: "Deep Analytics", logo: "/images/techstack_logos/Iconosquare-logo.webp" },
            { name: "Google Analytics", description: "Web Traffic", logo: "/images/organic_growth_and_seo/google-analytics-logo.webp", link: "/services/seo-services/technical-seo-services" },
            { name: "Hotjar", description: "Heatmaps", logo: "/images/techstack_logos/Hotjar-logo.png" },
            { name: "HypeAuditor", description: "Influencer Data", logo: "/images/techstack_logos/HypeAuditor-logo.png" },
            { name: "Mixpanel", description: "User Analytics", logo: "/images/techstack_logos/mixpanel-logo.png" },
        ],
    },
    {
        label: "Design Tools",
        icon: PenTool,
        tools: [
            { name: "Figma", description: "UI Design", logo: "/images/techstack_logos/figma-logo.svg" },
            { name: "Adobe Creative", description: "Pro Suite", logo: "/images/ai_automation_logos/adobe-logo.png" },
            { name: "Canva Pro", description: "Quick Design", logo: "/images/brand-identity-design-logos/canva-logo.png", link: "/services/web-design-development/branding-services" },
            { name: "Lottie", description: "Animations", logo: "/images/techstack_logos/Lottie-logo.webp" },
            { name: "Unsplash", description: "Stock Photos", logo: "/images/techstack_logos/Unsplash-logo.png", lightTile: true },
            { name: "Pexels", description: "Free Media", logo: "/images/techstack_logos/Pexels-logo.jpg" },
        ],
    },
    {
        label: "Growth Tools",
        icon: TrendingUp,
        tools: [
            { name: "Linktree", description: "Bio Links", logo: "/images/techstack_logos/Linktree-logo.png" },
            { name: "ManyChat", description: "DM Automation", logo: "/images/techstack_logos/ManyChat-logo.png" },
            { name: "HubSpot", description: "CRM & Marketing", logo: "/images/ai_automation_logos/hubspot-logo.png", link: "/services/ai-workflows-automations-services" },
            { name: "Mailchimp", description: "Email Marketing", logo: "/images/ai_automation_logos/mailchimp-logo.svg" },
            { name: "Zapier", description: "Automation", logo: "/images/ai_automation_logos/zapier-logo.svg", link: "/services/ai-workflows-automations-services" },
            { name: "Notion", description: "Content Planning", logo: "/images/techstack_logos/Notion-logo.png", lightTile: true },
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
                        style={{ backgroundColor: "rgba(225, 48, 108, 0.1)", borderColor: "rgba(225, 48, 108, 0.3)" }}
                    >
                        <Layers className="w-4 h-4" style={{ color: "var(--accent-instagram-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-instagram-text)" }}>Our Tech Stack</span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6">
                        <span style={{ color: "var(--foreground)" }}>Our Instagram</span>{" "}
                        <span style={{ color: "var(--accent-instagram-text)" }}>Tech Stack</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Industry-leading tools we use to create, schedule, and analyze your Instagram content.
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
                                    style={{ backgroundColor: "#c2185b" }}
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
                                                className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center transition-colors duration-200 group-hover:!bg-[#c2185b] group-hover:!text-white"
                                                style={{ backgroundColor: "rgba(225, 48, 108, 0.12)", color: "var(--accent-instagram-text)" }}
                                            >
                                                <tool.icon className="w-5 h-5" aria-hidden="true" />
                                            </div>
                                        ) : null}
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
                                                {tool.link ? (
                                                    <Link href={tool.link} className="hover:underline hover:text-[var(--accent-instagram-text)] transition-colors">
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
