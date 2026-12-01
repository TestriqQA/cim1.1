import type { ReactNode } from "react";
import {
    Magnet,
    Users,
    ShoppingCart,
    Video,
    MessageCircle,
    RefreshCcw,
    LayoutGrid,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Numbered list: 2 columns from lg, rows split by thin lines, no boxes. Phones: the number sits in the
// title row and the description takes the full width.
// Icon tiles use #0a58ca (white 6.6:1; Facebook blue #1877F2 is only 4.2:1), hover #08469f.
const services: { icon: LucideIcon; title: string; description: ReactNode }[] = [
    {
        // Magnet = lead capture (Target already means "Precision Targeting" in the hero).
        icon: Magnet,
        title: "Lead Generation Ads (Small Business & Enterprise)",
        description: "Capture high-quality leads directly within the Meta ecosystem. Our optimized lead forms and Facebook business ads manager services reduce friction, ensuring a seamless bridge between your ad and your CRM. We specialize in Facebook lead generation services for small business that deliver sales-ready prospects.",
    },
    {
        icon: ShoppingCart,
        title: "E-commerce & Catalog Ads (DPAs)",
        description: <>Scale your online store with Facebook ads management for <Link href="/services/web-design-development/ecommerce-development-company" className="text-[var(--accent-facebook-text)] hover:underline underline underline-offset-2">ecommerce</Link>. We implement Facebook dynamic product ads for retail that automatically showcase the right products to the right shoppers. Our experts are a leading <Link href="/services/web-design-development/shopify-development-services" className="text-[var(--accent-facebook-text)] hover:underline underline underline-offset-2">Shopify</Link> Facebook ads management agency, integrating directly with your store for real-time inventory syncing.</>,
    },
    {
        icon: Video,
        title: "Video & Reels Campaigns",
        description: <>Engage audiences with high-impact Facebook <Link href="/services/social-media-marketing-services/video-marketing-agency" className="text-[var(--accent-facebook-text)] hover:underline underline underline-offset-2">video ads</Link> marketing strategy. We design scroll-stopping Reels and video content optimized for mobile-first consumption, driving higher engagement and lower Facebook ads cost for small business 2026.</>,
    },
    {
        icon: Users,
        title: "Lookalike & Custom Audiences",
        description: <>Scale your reach by targeting users identical to your best customers. Using Lookalike audience creation and Custom audience targeting, we find high-intent users who are ready to buy, maximizing your paid <Link href="/services/social-media-marketing-services" className="text-[var(--accent-facebook-text)] hover:underline underline underline-offset-2">social media management</Link> budget.</>,
    },
    {
        // RefreshCcw = bringing visitors back (Repeat read as a music loop button).
        icon: RefreshCcw,
        title: "Retargeting & Remarketing Campaigns",
        description: "Don't let interested users slip away. Our Facebook retargeting ads management agency uses advanced Facebook Pixel setup and tracking to re-engage website visitors and cart abandoners with personalized offers that close the deal.",
    },
    {
        icon: MessageCircle,
        title: "Messenger & WhatsApp Ads",
        description: "Start meaningful conversations. We build social media engagement services via click-to-message ads that initiate real-time dialogue, shortening the sales cycle for professional services and high-ticket items.",
    },
];

export default function ServiceOverview() {
    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden transition-colors duration-300"
            style={{ backgroundColor: "var(--card-bg)" }}
        >
            <div className="mx-auto px-4 sm:px-6 md:px-12 xl:px-20 relative z-10">
                <div className="text-center mb-10 md:mb-12">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6"
                        style={{ backgroundColor: "rgba(24, 119, 242, 0.1)", borderColor: "rgba(24, 119, 242, 0.3)" }}
                    >
                        <LayoutGrid className="w-4 h-4" style={{ color: "var(--accent-facebook-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-facebook-text)" }}>Our Services</span>
                    </div>
                    <h2
                        className="text-balance text-3xl md:text-5xl font-bold mb-6 leading-tight"
                        style={{ color: "var(--foreground)" }}
                    >
                        Comprehensive Facebook{" "}
                        <span style={{ color: "var(--accent-facebook-text)" }}>
                            Advertising
                        </span>{" "}
                        Services
                    </h2>
                    <p
                        className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
                        style={{ color: "var(--secondary-text)" }}
                    >
                        As a full-service Facebook marketing agency, we provide end-to-end Facebook ads management services designed for scalability and technical excellence.
                    </p>
                </div>

                <ol className="grid lg:grid-cols-2 lg:gap-x-16 border-b lg:border-b-0" style={{ borderColor: "var(--border-color)" }}>
                    {services.map(({ icon: Icon, title, description }, idx) => (
                        <li
                            key={title}
                            className={`group grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-3 sm:flex sm:items-start sm:gap-6 py-6 md:py-8 border-t ${idx >= services.length - 2 ? "lg:border-b" : ""}`}
                            style={{ borderColor: "var(--border-color)" }}
                        >
                            <span
                                className="sm:w-14 shrink-0 text-2xl sm:text-4xl md:text-5xl font-bold leading-none tabular-nums transition-colors duration-200 group-hover:!text-[var(--accent-facebook-text)]"
                                style={{ color: "rgba(24, 119, 242, 0.35)" }}
                                aria-hidden="true"
                            >
                                {String(idx + 1).padStart(2, "0")}
                            </span>
                            <div className="contents sm:flex sm:flex-col sm:gap-3 sm:min-w-0">
                                <div className="flex items-center gap-3 min-w-0">
                                    <div
                                        className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-white transition-colors duration-200 group-hover:!bg-[#08469f]"
                                        style={{ backgroundColor: "#0a58ca" }}
                                    >
                                        <Icon className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <h3
                                        className="text-balance text-lg md:text-xl font-bold leading-snug"
                                        style={{ color: "var(--foreground)" }}
                                    >
                                        {title}
                                    </h3>
                                </div>
                                <p className="col-span-2 text-sm sm:text-base leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                                    {description}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
