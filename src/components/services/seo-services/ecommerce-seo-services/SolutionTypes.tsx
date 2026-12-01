"use client";

import { useState } from "react";
import {
    ShoppingBasket,
    Boxes,
    Blocks,
    Store,
    Shirt,
    Laptop,
    Sparkles,
    Sofa,
    Puzzle,
} from "lucide-react";
import Link from "next/link";

export default function SolutionTypes() {
    const [activeIdx, setActiveIdx] = useState<number | null>(null);

    // E-commerce SEO Light Blue theme color
    const commerceBlue = "#0EA5E9";

    // Icons by meaning (Technical SEO set, 30 Nov 2026), the same as the hero's
    // "Platforms We Optimize" tiles: Shopify = ShoppingBasket (its logo is a
    // bag; ShoppingBag is the hero pill's icon), Magento = Boxes (large
    // catalogues; was a hand-drawn copy of Layers, the Tech Stack pill's icon),
    // WooCommerce = Blocks (a WordPress plugin), BigCommerce = Store (was Globe,
    // which means international), Fashion = Shirt, Electronics = Laptop, Health
    // & Beauty = Sparkles (kept), Home & Furniture = Sofa.
    const platforms = [
        {
            id: "shopify",
            title: "Shopify SEO",
            description: <>Shopify-Specific Optimization: Master Shopify&apos;s Liquid template structure, app ecosystem, and built-in limitations. We optimize <Link href="/services/web-design-development/shopify-development-services" className="underline underline-offset-2 hover:underline" style={{ color: "var(--accent-sky-text)" }}>Shopify collection pages</Link>, implement 301 redirects, fix duplicate content issues from /collections/ and /products/ URLs, and leverage Shopify apps for reviews and schema. Perfect for ecommerce SEO for small business and DTC brands.</>,
            icon: ShoppingBasket,
            color: "#96bf48", // Shopify green
        },
        {
            id: "magento",
            title: "Magento SEO",
            description: <>Enterprise-Grade Magento SEO: Complex technical optimization for large-scale <Link href="/services/web-design-development/ecommerce-development-company" className="underline underline-offset-2 hover:underline" style={{ color: "var(--accent-sky-text)" }}>Adobe Commerce</Link> stores managing 10,000+ SKUs. We configure layered navigation SEO, optimize MySQL queries, implement Varnish caching, fix canonical chains, and manage multi-store/multi-language instances. Ideal for enterprise ecommerce SEO services for large brands.</>,
            icon: Boxes,
            color: "#f46f25", // Magento orange
        },
        {
            id: "woocommerce",
            title: "WooCommerce",
            description: <>WordPress + WooCommerce Power: Leverage WordPress flexibility with <Link href="/services/web-design-development/ecommerce-development-company" className="underline underline-offset-2 hover:underline" style={{ color: "var(--accent-sky-text)" }}>WooCommerce ecommerce</Link> functionality. We optimize product schema, category taxonomies, WooCommerce-specific permalinks, and integrate Yoast/RankMath for perfect on-page optimization. Great for content-rich stores needing ecommerce content marketing and SEO strategy.</>,
            icon: Blocks,
            color: "#96588a", // WooCommerce purple
        },
        {
            id: "bigcommerce",
            title: "BigCommerce",
            description: <>BigCommerce SaaS Excellence: Strategic implementation for <Link href="/services/web-design-development/ecommerce-development-company" className="underline underline-offset-2 hover:underline" style={{ color: "var(--accent-sky-text)" }}>BigCommerce</Link>&apos;s robust SaaS environment. Optimize faceted search, custom fields, AMP pages, and headless BigCommerce builds. We handle 301 redirects, CDN optimization, and BigCommerce&apos;s unique URL structure for maximum rankings.</>,
            icon: Store,
            color: "var(--secondary-text)", // BigCommerce black/dark
        },
        {
            id: "fashion",
            title: "Fashion & Apparel",
            description: "Ecommerce SEO for Fashion and Apparel Brands: Visual-heavy strategies for clothing, accessories, and luxury goods. Optimize size/color variants, seasonal collections, and visual search optimization.",
            icon: Shirt,
            color: commerceBlue,
        },
        {
            id: "electronics",
            title: "Electronics & Tech",
            description: "Ecommerce SEO for Electronics and Tech Stores: Technical spec optimization, comparison pages, and detailed product specifications that rank for high-value tech queries.",
            icon: Laptop,
            color: "#3B82F6",
        },
        {
            id: "health",
            title: "Health & Beauty",
            description: <>Ecommerce SEO for <Link href="/services/web-design-development/healthcare-portals" className="underline underline-offset-2 hover:underline" style={{ color: "var(--accent-sky-text)" }}>Health and Beauty Products</Link>: Navigate supplement/cosmetic regulations, optimize ingredient-focused content, and build authority with scientific backing.</>,
            icon: Sparkles,
            color: "#EC4899",
        },
        {
            id: "home",
            title: "Home & Furniture",
            description: "Ecommerce SEO for Home and Furniture Stores: Large-item optimization, room-specific categories, style guides, and visual merchandising SEO tactics.",
            icon: Sofa,
            color: "#F59E0B",
        },
    ];

    // Map the decorative platform hues to theme-aware tokens that pass WCAG AA
    // in BOTH themes. Used only where the color is applied to text.
    const textAccentMap: Record<string, string> = {
        "#96bf48": "var(--accent-lime-text)",
        "#f46f25": "var(--accent-orange-text)",
        "#96588a": "var(--accent-violet-text)",
        "#0ea5e9": "var(--accent-sky-text)",
        "#3b82f6": "var(--brand-blue-text)",
        "#ec4899": "var(--accent-pink-text)",
        "#f59e0b": "var(--accent-amber-text)",
    };
    const textAccent = (color: string) => textAccentMap[color.toLowerCase()] ?? color;

    // Glyph colour for the ACTIVE chip, whose background is the brand fill itself.
    // White clears WCAG 1.4.11's 3:1 on the darker fills but not the paler ones
    // (#96bf48 2.13, #0ea5e9 2.77, #f46f25 2.94, #f59e0b 2.15), so those take a
    // dark glyph instead - the brand fill is never altered. The BigCommerce card
    // fills with var(--secondary-text), which flips between themes, so its glyph
    // tracks var(--card-bg) and stays legible in both.
    const onAccentFgMap: Record<string, string> = {
        "#96bf48": "#1c1c1c",
        "#f46f25": "#1c1c1c",
        "#0ea5e9": "#1c1c1c",
        "#f59e0b": "#1c1c1c",
        "var(--secondary-text)": "var(--card-bg)",
    };
    const onAccentFg = (color: string) => onAccentFgMap[color.toLowerCase()] ?? "white";

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--background)", borderColor: "#555555" }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
                    {/* Badge */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${commerceBlue}15`,
                            borderColor: `${commerceBlue}40`,
                        }}
                    >
                        {/* Standard Solutions icon (was Layers, the Tech Stack pill's icon). */}
                        <Puzzle className="w-4 h-4" style={{ color: "var(--accent-sky-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-sky-text)" }}>
                            Platform Expertise
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Platform & Industry <span style={{ color: "var(--accent-sky-text)" }}>Expertise</span>
                    </h2>
                    <p className="text-lg" style={{ color: "var(--secondary-text)" }}>
                        Whether you&apos;re on a SaaS platform or custom headless build, we tailor ecommerce SEO services to your technology stack and industry vertical.
                    </p>
                </div>

                {/* Equal cards wherever they sit side by side; phone cards fit their
                    text (Technical SEO set, 30 Nov 2026). */}
                {/* Rows size to their own cards (user, 1 Dec 2026: remove unwanted space).
                    Cards side by side still match (grid items stretch to their row);
                    all-rows-equal (md:auto-rows-fr) stretched short rows to the tallest
                    card on the page, leaving up to 235px empty at 1024. */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {platforms.map((platform, idx) => {
                        const Icon = platform.icon;
                        const isActive = activeIdx === idx;

                        return (
                            <div
                                key={platform.id}
                                className="group relative cursor-pointer"
                                onMouseEnter={() => setActiveIdx(idx)}
                                onMouseLeave={() => setActiveIdx(null)}
                            >
                                <div
                                    className={`
                                        h-full p-6 md:p-8 rounded-3xl border transition-all duration-300
                                        ${isActive ? "scale-[1.02]" : ""}
                                    `}
                                    style={{
                                        borderColor: isActive ? platform.color : "var(--border-color)",
                                        backgroundColor: "var(--card-bg)",
                                    }}
                                >
                                    {/* Hover (Technical SEO set, 30 Nov 2026): the coloured shadow,
                                        the "Platform" tag beside the icon and the bar that slid in
                                        at the card's bottom were removed. The border, tile and title
                                        colour change and the slight grow stay. */}
                                    <div className="mb-6">
                                        <div
                                            className="w-14 h-14 rounded-full flex items-center justify-center transition-colors duration-300"
                                            style={{
                                                backgroundColor: isActive ? platform.color : `${platform.color}15`,
                                                color: isActive ? onAccentFg(platform.color) : textAccent(platform.color)
                                            }}
                                        >
                                            <Icon className="w-7 h-7" aria-hidden="true" />
                                        </div>
                                    </div>

                                    <h3
                                        className="text-xl font-bold mb-3 transition-colors duration-300"
                                        style={{ color: isActive ? textAccent(platform.color) : "var(--foreground)" }}
                                    >
                                        {platform.title}
                                    </h3>
                                    <p className="leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                                        {platform.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
