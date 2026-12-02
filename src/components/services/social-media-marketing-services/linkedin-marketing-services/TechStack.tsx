import Image from "next/image";
import Link from "next/link";
import {
    Linkedin,
    Contact,
    BarChart3,
    Palette,
    Zap,
    Layers,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Category rows: every tool is visible (the old tabs hid 24 of 29). Logos show bare; `lightTile` logos are
// dark and nearly vanish on the dark theme, so they sit on a small white tile. LinkedIn's own tools already
// use the current LinkedIn "in" mark (LinkedIn-InBug.png).
type Tool = { name: string; description: string; logo: string; link?: string; lightTile?: boolean };

const categories: { label: string; icon: LucideIcon; tools: Tool[] }[] = [
    {
        label: "LinkedIn Tools",
        icon: Linkedin,
        tools: [
            { name: "LinkedIn Campaign Manager", description: "Advanced ad bidding and audience segmentation.", logo: "/images/performance-marketing-logos/LinkedIn-InBug.png" },
            { name: "LinkedIn Sales Navigator", description: "Hyper-targeted prospecting & outreach automation.", logo: "/images/performance-marketing-logos/LinkedIn-InBug.png" },
            { name: "LinkedIn Insight Tag", description: "Detailed conversion tracking and Matched Audience remarketing.", logo: "/images/performance-marketing-logos/LinkedIn-InBug.png" },
            { name: "AI-Audience Modeling", description: "Predictive analytics for 2026 lead forecasting.", logo: "/images/performance-marketing-logos/LinkedIn-InBug.png" },
            { name: "Sales Navigator Integration", description: "Seamless CRM syncing for sales-ready leads.", logo: "/images/performance-marketing-logos/LinkedIn-InBug.png" },
        ],
    },
    {
        label: "CRM & Sales",
        icon: Contact,
        tools: [
            { name: "HubSpot", description: "CRM & Marketing", logo: "/images/ai_automation_logos/hubspot-logo.png", link: "/services/ai-workflows-automations-services" },
            { name: "Salesforce", description: "Enterprise CRM", logo: "/images/ai_automation_logos/salesforce-logo.png" },
            { name: "Pipedrive", description: "Sales CRM", logo: "/images/techstack_logos/Pipedrive-logo.jpg" },
            { name: "Zoho CRM", description: "Business CRM", logo: "/images/techstack_logos/Zoho-CRM-logo.png" },
            // Was the Microsoft 365 logo; the Dynamics 365 icon is the right product mark.
            { name: "Microsoft Dynamics", description: "Enterprise Suite", logo: "/images/techstack_logos/Dynamics-365-icon.svg" },
            // Black mark on a yellow square: visible on both themes.
            { name: "Apollo.io", description: "Sales Intelligence", logo: "/images/techstack_logos/Apolloio-logo.png" },
        ],
    },
    {
        label: "Analytics",
        icon: BarChart3,
        tools: [
            { name: "LinkedIn Analytics", description: "Native Insights", logo: "/images/performance-marketing-logos/LinkedIn-InBug.png" },
            { name: "Google Analytics", description: "Web Traffic", logo: "/images/organic_growth_and_seo/google-analytics-logo.webp", link: "/services/seo-services/technical-seo-services" },
            // Was "Google Looker" / "Data Studio": Google renamed Data Studio to Looker Studio in 2022.
            { name: "Looker Studio", description: "Reporting", logo: "/images/techstack_logos/Google-Looker-Studio-logo.svg" },
            { name: "Tableau", description: "Visualization", logo: "/images/ai_automation_logos/tableau-logo.svg" },
            { name: "Mixpanel", description: "Product Analytics", logo: "/images/techstack_logos/mixpanel-logo.png" },
            { name: "Hotjar", description: "Heatmaps", logo: "/images/techstack_logos/Hotjar-logo.png" },
        ],
    },
    {
        label: "Content Tools",
        icon: Palette,
        tools: [
            { name: "Canva", description: "Graphics Design", logo: "/images/brand-identity-design-logos/canva-logo.png", link: "/services/web-design-development/branding-services" },
            { name: "Adobe Creative", description: "Pro Design", logo: "/images/ai_automation_logos/adobe-logo.png" },
            { name: "Figma", description: "UI Design", logo: "/images/techstack_logos/figma-logo.svg" },
            { name: "Loom", description: "Video Recording", logo: "/images/techstack_logos/Loom-logo.png" },
            { name: "Grammarly", description: "Writing Assistant", logo: "/images/techstack_logos/Grammarly-logo.jpg" },
            { name: "Notion", description: "Content Planning", logo: "/images/techstack_logos/Notion-logo.png", lightTile: true },
        ],
    },
    {
        label: "Automation",
        icon: Zap,
        tools: [
            { name: "Zapier", description: "Workflow Automation", logo: "/images/ai_automation_logos/zapier-logo.svg", link: "/services/ai-workflows-automations-services" },
            { name: "Make", description: "Integrations", logo: "/images/ai_automation_logos/make-logo.png", lightTile: true },
            { name: "HubSpot Automation", description: "Marketing Automation", logo: "/images/ai_automation_logos/hubspot-logo.png" },
            // Mostly black (the Freddie mark): white tile.
            { name: "Mailchimp", description: "Email Marketing", logo: "/images/ai_automation_logos/mailchimp-logo.svg", lightTile: true },
            { name: "Calendly", description: "Scheduling", logo: "/images/techstack_logos/calendly-logo.webp" },
            { name: "Slack", description: "Team Communication", logo: "/images/techstack_logos/slack-logo.svg" },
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
                        style={{ backgroundColor: "rgba(10, 102, 194, 0.1)", borderColor: "rgba(10, 102, 194, 0.3)" }}
                    >
                        <Layers className="w-4 h-4" style={{ color: "var(--accent-linkedin-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-linkedin-text)" }}>Our Tech Stack</span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6">
                        <span style={{ color: "var(--foreground)" }}>Our LinkedIn</span>{" "}
                        <span style={{ color: "var(--accent-linkedin-text)" }}>Tech Stack</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        We use the world&apos;s most advanced B2B tools to scale your business.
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
                                    style={{ backgroundColor: "#0a66c2" }}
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
                                        <div className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${tool.lightTile ? "bg-white p-1.5" : ""}`}>
                                            <Image src={tool.logo} alt={tool.name} width={32} height={32} className="w-8 h-8 object-contain" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold leading-snug" style={{ color: "var(--foreground)" }}>
                                                {tool.link ? (
                                                    <Link href={tool.link} className="hover:underline hover:text-[var(--accent-linkedin-text)] transition-colors">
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
