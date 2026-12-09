import type { ReactNode } from "react";
import {
    Camera,
    Film,
    ShoppingBag,
    Users,
    Megaphone,
    RefreshCcw,
    LayoutGrid,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Numbered list: 2 columns from lg, rows split by thin lines, no boxes. Phones: the number sits in the
// title row and the description takes the full width.
// Icon tiles use #c2185b (white 5.9:1; Instagram magenta #E1306C is only 4.3:1), hover #9c1449.
const linkClass = "text-[var(--accent-instagram-text)] hover:underline underline underline-offset-2";

const services: { icon: LucideIcon; title: string; description: ReactNode }[] = [
    {
        // Film = Reels, same icon as the Reels chip in the hero.
        icon: Film,
        title: "Instagram Reels Marketing & Production Agency",
        description: <><Link href="/services/social-media-marketing-services/video-marketing-agency" className={linkClass}>Reels</Link> are the primary growth lever in 2026. Our production team crafts viral-worthy, short-form video content that hooks viewers in the first 0.5 seconds.</>,
    },
    {
        icon: Camera,
        title: "Custom Instagram Content Creation Services",
        description: <>Static images aren&apos;t enough. We build a cohesive <Link href="/services/web-design-development/branding-services" className={linkClass}>Brand Identity</Link> and Aesthetic Design Service that makes your profile a destination.</>,
    },
    {
        icon: Megaphone,
        title: "Instagram Advertising Services & Ad Management",
        description: <>Go beyond &apos;Boost Post.&apos; Our <Link href="/services/performance-marketing/meta-ads" className={linkClass}>Instagram ad campaign management</Link> for ecommerce utilizes advanced Meta Pixel tracking and CAPI integration.</>,
    },
    {
        icon: Users,
        title: "Influencer Partnerships & UGC",
        description: "Integrating User-Generated Content (UGC) and connecting with the right influencers to build iron-clad trust.",
    },
    {
        icon: ShoppingBag,
        title: "Instagram Shopping & Commerce",
        description: <>Set up and optimize your <Link href="/services/web-design-development/shopify-development-services" className={linkClass}>Instagram Shop</Link> to drive direct sales with shoppable posts and product tags.</>,
    },
    {
        // RefreshCcw = bringing visitors back (was BarChart3, which reads as analytics).
        icon: RefreshCcw,
        title: "Post-Conversion & Retargeting",
        description: "Capturing high-intent users who’ve interacted with your brand via retargeting loops and full-funnel ads.",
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
                        style={{ backgroundColor: "rgba(225, 48, 108, 0.1)", borderColor: "rgba(225, 48, 108, 0.3)" }}
                    >
                        <LayoutGrid className="w-4 h-4" style={{ color: "var(--accent-instagram-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-instagram-text)" }}>Our Services</span>
                    </div>
                    <h2
                        className="text-balance text-3xl md:text-5xl font-bold mb-6 leading-tight"
                        style={{ color: "var(--foreground)" }}
                    >
                        Comprehensive{" "}
                        <span style={{ color: "var(--accent-instagram-text)" }}>
                            Instagram Marketing
                        </span>{" "}
                        Services
                    </h2>
                    <p
                        className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
                        style={{ color: "var(--secondary-text)" }}
                    >
                        Transform your profile into a revenue-generating engine with our suite of specialized Instagram Management Services.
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
                                className="sm:w-14 shrink-0 text-2xl sm:text-4xl md:text-5xl font-bold leading-none tabular-nums transition-colors duration-200 group-hover:!text-[var(--accent-instagram-text)]"
                                style={{ color: "rgba(225, 48, 108, 0.35)" }}
                                aria-hidden="true"
                            >
                                {String(idx + 1).padStart(2, "0")}
                            </span>
                            <div className="contents sm:flex sm:flex-col sm:gap-3 sm:min-w-0">
                                <div className="flex items-center gap-3 min-w-0">
                                    <div
                                        className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-white transition-colors duration-200 group-hover:!bg-[#9c1449]"
                                        style={{ backgroundColor: "#c2185b" }}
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
