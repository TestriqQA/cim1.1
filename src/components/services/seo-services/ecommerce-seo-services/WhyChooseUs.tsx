"use client";

import { DollarSign, Cog, Code, BadgeCheck, MousePointerClick, ChartColumn, Trophy } from "lucide-react";
import Link from "next/link";

// Why Choose Us, layout C "centred header + 3x2 cards" (Technical SEO set, 30 Nov 2026).
// Centred pill, heading and intro, then six cards (rows size to their own cards; phone
// cards fit their text) in 3 columns. Hover is calm: the border turns sky blue
// and the icon tile fills in; no lift, shadow or glow. Replaces the sticky
// left column + 2-column grid.
export default function WhyChooseUs() {
    // E-commerce SEO Light Blue theme color
    const commerceBlue = "#7447c0";

    // Icons by meaning (they were DollarSign, Search, Zap, Globe, Users and
    // TrendingUp): revenue = DollarSign (kept), programmatic / automation at
    // scale = Cog, technical = Code (as on Our Service's technical card),
    // multi-platform pros = BadgeCheck (Globe means international), UX & CRO =
    // MousePointerClick (as in the hero and Our Service), data = ChartColumn.
    const reasons = [
        {
            icon: DollarSign,
            title: "Revenue-First Mindset",
            description: <>We obsess over <Link href="/services/seo-services" className="underline underline-offset-2 hover:underline" style={{ color: "var(--accent-sky-text)" }}>ecommerce SEO ranking factors</Link> that drive sales, not vanity traffic metrics. Every optimization decision is filtered through: &apos;Will this increase revenue?&apos; Our hire ecommerce SEO expert team focuses on transactional keywords, product page conversion optimization, and customer lifetime value - not just rankings.</>,
        },
        {
            icon: Cog,
            title: "Scalable Programmatic Strategies",
            description: "Optimizing 10,000+ product pages manually is impossible. We use programmatic approaches, template optimization, and automation to efficiently scale across massive catalogs while maintaining quality. Perfect for enterprise ecommerce SEO services for large brands managing complex inventories.",
        },
        {
            icon: Code,
            title: "Deep Technical Expertise",
            description: <>Our developers and SEO specialists work in perfect harmony to fix critical site speed issues, JavaScript rendering problems, server response time bottlenecks, and architectural inefficiencies. We speak the language of CTOs and can implement complex <Link href="/services/seo-services/technical-seo-services" className="underline underline-offset-2 hover:underline" style={{ color: "var(--accent-sky-text)" }}>technical solutions</Link> that most agencies can&apos;t handle.</>,
        },
        {
            icon: BadgeCheck,
            title: "Multi-Platform Ecommerce Pros",
            description: <>Extensive experience with <Link href="/services/web-design-development/shopify-development-services" className="underline underline-offset-2 hover:underline" style={{ color: "var(--accent-sky-text)" }}>Shopify</Link>, Magento, WooCommerce, BigCommerce, and custom headless builds. We understand each platform&apos;s unique technical limitations, optimization opportunities, and best practices - no cookie-cutter strategies.</>,
        },
        {
            icon: MousePointerClick,
            title: "UX & CRO Integration",
            description: <>We optimize for both search bots AND human shoppers. Every change considers <Link href="/services/web-design-development" className="underline underline-offset-2 hover:underline" style={{ color: "var(--accent-sky-text)" }}>user experience</Link>, conversion rate optimization, cart abandonment reduction, and mobile usability. Our ecommerce conversion rate optimization approach ensures traffic actually converts.</>,
        },
        {
            icon: ChartColumn,
            title: "Data-Driven Decision Making",
            description: "Every recommendation is backed by deep analytics, competitor intelligence, A/B testing results, and historical performance data. We don't guess - we analyze, test, and prove strategies before implementing at scale.",
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--background)", borderColor: "#555555" }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                {/* Centred header */}
                <div className="text-center mb-10 md:mb-12">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${commerceBlue}15`,
                            borderColor: `${commerceBlue}40`,
                        }}
                    >
                        <Trophy className="w-4 h-4" style={{ color: "var(--accent-sky-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-sky-text)" }}>
                            Why Choose Us
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Why Top Brands <br />
                        <span style={{ color: "var(--accent-sky-text)" }}>Choose Our Ecommerce SEO Agency</span>
                    </h2>
                    <p className="text-lg max-w-3xl mx-auto leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                        Ecommerce SEO is a different beast. You need the best ecommerce SEO agency for high-growth brands who understands merchandise, not just metadata. We don&apos;t just drive traffic - we optimize for buyers ready to purchase. Every tactic aligns with conversion rate optimization, targeting transactional searches that drive sales, not vanity metrics. Whether you&apos;re a small business online store or an enterprise ecommerce brand, we deliver results.
                    </p>

                    {/* The page's one concrete figure, kept (a real number, not a vague
                        stat), now a compact centred callout under the intro. */}
                    <div
                        className="mt-8 inline-flex flex-col sm:flex-row items-center gap-1 sm:gap-4 px-6 py-4 rounded-2xl border max-w-2xl"
                        style={{
                            borderColor: `${commerceBlue}30`,
                            backgroundColor: `${commerceBlue}05`
                        }}
                    >
                        <div className="text-3xl md:text-4xl font-bold flex-shrink-0" style={{ color: "var(--accent-sky-text)" }}>300%+</div>
                        <p className="text-sm md:text-base text-center sm:text-left" style={{ color: "var(--secondary-text)" }}>average increase in organic revenue in first 6 months (based on our client case studies).</p>
                    </div>
                </div>

                {/* Six equal cards, 3 per row on desktop. */}
                {/* Rows size to their own cards (user, 1 Dec 2026: remove unwanted space).
                    Cards side by side still match (grid items stretch to their row);
                    all-rows-equal (md:auto-rows-fr) stretched short rows to the tallest
                    card on the page, leaving up to 235px empty at 1024. */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reasons.map((reason) => {
                        const Icon = reason.icon;
                        return (
                            <div
                                key={reason.title}
                                className="group h-full p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-(--rd-brand-text)/60"
                                style={{ backgroundColor: "var(--card-bg)" }}
                            >
                                {/* Tile: sky tint with the darker sky text token (the bright
                                    #7447c0 glyph is under 3:1); fills #7447c2 with a white
                                    icon (5.9:1) on hover. */}
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-[#4b277a]/15 text-[var(--accent-sky-text)] transition-colors duration-300 motion-reduce:transition-none group-hover:bg-[#4b277a] group-hover:text-white">
                                    <Icon className="w-6 h-6" aria-hidden="true" />
                                </div>
                                <h3 className="text-lg md:text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
                                    {reason.title}
                                </h3>
                                <p className="leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                                    {reason.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
