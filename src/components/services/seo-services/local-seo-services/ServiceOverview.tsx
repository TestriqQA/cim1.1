"use client";

import { useState } from "react";
import {
    Store,
    Contact,
    Star,
    Layout,
    Map,
    Smartphone,
    LayoutGrid,
} from "lucide-react";
import Link from "next/link";

export default function ServiceOverview() {
    const [hoveredCard, setHoveredCard] = useState<number | null>(null);

    // Local SEO Amber theme color
    const localAmber = "#F59E0B";

    const services = [
        // Icons by meaning (Technical SEO set, 30 Nov 2026): Google Business
        // Profile = Store (the business listing; MapPin is the hero pill's icon),
        // citations / NAP = Contact (name, address, phone card), reviews = Star
        // (as on the hero's 5-Star card), Map Pack = Map, mobile = Smartphone.
        {
            icon: Store,
            title: <Link href="/services/seo-services" className="hover:underline">Google Business Profile Management</Link>,
            description: "Complete GBP setup, verification & ongoing optimization - We claim and optimize every field in your Google Business Profile (formerly GMB), including Q&As, posts, booking buttons, and product catalogs.",
            color: localAmber,
        },
        {
            icon: Contact,
            title: <span><Link href="/services/seo-services/link-building" className="hover:underline">Local Citations</Link> & <Link href="/services/seo-services/technical-seo-services" className="hover:underline">NAP Consistency</Link></span>,
            description: "Building authoritative citations across 50+ high-DA directories - Inconsistent NAP data is the #1 reason local businesses fail to rank. We manually audit and correct your business listings.",
            color: "#3B82F6",
        },
        {
            icon: Star,
            title: <Link href="/services/performance-marketing" className="hover:underline">Review Management & Reputation SEO</Link>,
            description: "Generate 5-star reviews & professionally respond to all feedback - Reviews account for 15.4% of Google's local ranking algorithm. We implement automated SMS/email review request workflows.",
            color: "#10B981",
        },
        {
            icon: Layout,
            title: <span><Link href="/services/seo-services/on-page-seo-services" className="hover:underline">On-Page Localization</Link> & <Link href="/services/web-design-development/landing-pages" className="hover:underline">Landing Pages</Link></span>,
            description: <>Location-specific schema, keywords & geo-targeted content - We create dedicated <Link href="/services/web-design-development/landing-pages" className="underline underline-offset-2 hover:text-[var(--accent-violet-text)] transition-colors">landing pages</Link> for each service area with unique LocalBusiness schema markup and city-specific keywords.</>,
            color: "#8B5CF6",
        },
        {
            icon: Map,
            title: <Link href="/services/seo-services" className="hover:underline">Google Map Pack Optimization</Link>,
            description: "Proprietary tactics to secure the Local 3-Pack - The Map Pack appears above organic results for 93% of local searches. We optimize for Google's proximity, relevance, and prominence signals.",
            color: "#EC4899",
        },
        {
            icon: Smartphone,
            title: <span><Link href="/services/web-design-development" className="hover:underline">Mobile</Link> & 'Near Me' Search Optimization</span>,
            description: 'Flawless mobile experience for on-the-go searchers - 76% of local searches happen on mobile devices, with 28% converting within 24 hours. We ensure your site has 2-second load times on 4G.',
            color: "#06B6D4",
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden transition-colors duration-300 border-t"
            style={{
                backgroundColor: "var(--background)",
                borderColor: "#555555"
            }}
        >
            {/* Animated background elements */}

            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                {/* Header */}
                <div className="text-center mb-10 md:mb-12">
                    {/* Section pill (Technical SEO set, 30 Nov 2026): sentence case
                        with the standard Our Service icon; card-bg background kept. */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: "var(--card-bg)",
                            borderColor: `${localAmber}30`,
                        }}
                    >
                        <LayoutGrid className="w-4 h-4" style={{ color: "var(--accent-amber-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-amber-text)" }}>
                            Our Service
                        </span>
                    </div>
                    <h2
                        className="text-3xl md:text-5xl font-bold mb-6 leading-tight"
                        style={{ color: "var(--foreground)" }}
                    >
                        Local SEO <span style={{ color: "var(--accent-amber-text)" }}>Solutions</span>
                    </h2>
                    <p
                        className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
                        style={{ color: "var(--secondary-text)" }}
                    >
                        Comprehensive strategies to dominate your neighborhood's search results. Our full-service local SEO company provides end-to-end solutions tailored to your geographic market.
                    </p>
                </div>

                {/* Services Grid */}
                {/* md:auto-rows-fr: one card size wherever cards sit side by side;
                    phone cards fit their text (Technical SEO set, 30 Nov 2026). */}
                <div className="grid md:auto-rows-fr md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, idx) => {
                        const Icon = service.icon;
                        const isHovered = hoveredCard === idx;

                        return (
                            <div
                                key={idx}
                                className="group"
                                onMouseEnter={() => setHoveredCard(idx)}
                                onMouseLeave={() => setHoveredCard(null)}
                            >
                                {/* Hover (Technical SEO set, 30 Nov 2026): the gradient fade,
                                    the tile turning round and its coloured shadow are removed.
                                    The border and tile take the card colour; the lift stays. */}
                                <div
                                    className={`
                                        relative p-6 md:p-8 rounded-3xl border transition-all duration-500 overflow-hidden h-full
                                        ${isHovered ? "-translate-y-2" : ""}
                                    `}
                                    style={{
                                        borderColor: isHovered ? service.color : "var(--border-color)",
                                        backgroundColor: "var(--card-bg)"
                                    }}
                                >
                                    {/* Icon container */}
                                    <div className="relative mb-6">
                                        <div
                                            className="w-16 h-16 rounded-2xl flex items-center justify-center transition-colors duration-500"
                                            style={{
                                                backgroundColor: isHovered ? service.color : "var(--background)",
                                            }}
                                        >
                                            <Icon
                                                className="w-8 h-8 transition-colors duration-500"
                                                style={{
                                                    color: isHovered ? "white" : "var(--foreground)",
                                                }}
                                            />
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <h3
                                        className="text-xl font-bold mb-3 transition-colors duration-300 relative z-10"
                                        style={{ color: "var(--foreground)" }}
                                    >
                                        {service.title}
                                    </h3>
                                    <p
                                        className="leading-relaxed relative z-10"
                                        style={{ color: "var(--secondary-text)" }}
                                    >
                                        {service.description}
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
