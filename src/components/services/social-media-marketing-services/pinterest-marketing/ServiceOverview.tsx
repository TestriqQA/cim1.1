import type { ReactNode } from "react";
import {
    Megaphone,
    Image as ImageIcon,
    ShoppingCart,
    TrendingUp,
    Search,
    ChartLine,
    LayoutGrid,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Numbered list: 2 columns from lg, rows split by thin lines, no boxes. Phones: the number sits in the
// title row and the description takes the full width.
// Icon tiles use #c8001e (white 6.0:1; Pinterest red #E60023 is 4.8:1, too bright as a fill), hover #a3001a.
// The old per-card colours (pastel coral, teal, yellow, mint, plum) are dropped: one page colour, as on Facebook.
const services: { icon: LucideIcon; key: string; title: ReactNode; description: ReactNode }[] = [
    {
        icon: Megaphone,
        key: "advertising",
        title: <Link href="/services/performance-marketing" className="hover:underline">Pinterest Advertising</Link>,
        description: "Promoted Pins, Shopping Ads, and Video campaigns that reach users at the moment of inspiration.",
    },
    {
        icon: ImageIcon,
        key: "pin-strategy",
        title: "Pin Strategy & Creation",
        description: "Eye-catching pins optimized for discovery, engagement, and click-through rates.",
    },
    {
        icon: ShoppingCart,
        key: "catalog",
        title: <Link href="/services/web-design-development/ecommerce-development-company" className="hover:underline">Shopping Catalog Integration</Link>,
        description: "Seamless product catalog sync to enable shoppable pins and drive direct sales.",
    },
    {
        icon: TrendingUp,
        key: "trends",
        title: "Trend Analysis",
        description: "Leverage Pinterest Trends to create timely content that captures seasonal demand.",
    },
    {
        icon: Search,
        key: "seo",
        title: <Link href="/services/seo-services" className="hover:underline">Pinterest SEO</Link>,
        description: "Keyword-optimized boards, pins, and descriptions to maximize organic discovery.",
    },
    {
        // ChartLine = analytics, same as the Analytics row in the Tech Stack (was BarChart).
        icon: ChartLine,
        key: "analytics",
        title: <Link href="/services/seo-services/technical-seo-services" className="hover:underline">Analytics & Insights</Link>,
        description: "Comprehensive reporting on pin performance, audience insights, and conversion tracking.",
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
                        style={{ backgroundColor: "rgba(230, 0, 35, 0.1)", borderColor: "rgba(230, 0, 35, 0.3)" }}
                    >
                        <LayoutGrid className="w-4 h-4" style={{ color: "var(--accent-pinterest-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-pinterest-text)" }}>Our Services</span>
                    </div>
                    <h2
                        className="text-balance text-3xl md:text-5xl font-bold mb-6 leading-tight"
                        style={{ color: "var(--foreground)" }}
                    >
                        Pinterest{" "}
                        <span style={{ color: "var(--accent-pinterest-text)" }}>
                            Marketing Services
                        </span>
                    </h2>
                    <p
                        className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
                        style={{ color: "var(--secondary-text)" }}
                    >
                        End-to-end Pinterest marketing to inspire your audience and drive measurable results.
                    </p>
                </div>

                <ol className="grid lg:grid-cols-2 lg:gap-x-16 border-b lg:border-b-0" style={{ borderColor: "var(--border-color)" }}>
                    {services.map(({ icon: Icon, key, title, description }, idx) => (
                        <li
                            key={key}
                            className={`group grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-3 sm:flex sm:items-start sm:gap-6 py-6 md:py-8 border-t ${idx >= services.length - 2 ? "lg:border-b" : ""}`}
                            style={{ borderColor: "var(--border-color)" }}
                        >
                            <span
                                className="sm:w-14 shrink-0 text-2xl sm:text-4xl md:text-5xl font-bold leading-none tabular-nums transition-colors duration-200 group-hover:!text-[var(--accent-pinterest-text)]"
                                style={{ color: "rgba(230, 0, 35, 0.35)" }}
                                aria-hidden="true"
                            >
                                {String(idx + 1).padStart(2, "0")}
                            </span>
                            <div className="contents sm:flex sm:flex-col sm:gap-3 sm:min-w-0">
                                <div className="flex items-center gap-3 min-w-0">
                                    <div
                                        className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-white transition-colors duration-200 group-hover:!bg-[#a3001a]"
                                        style={{ backgroundColor: "#c8001e" }}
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
