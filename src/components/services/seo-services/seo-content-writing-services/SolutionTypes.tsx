"use client";

import { useState } from "react";
import {
    Cloud,
    ShoppingBag,
    House,
    GraduationCap,
    HeartPulse,
    Gavel,
    Factory,
} from "lucide-react";
import Link from "next/link";

export default function SolutionTypes() {
    const [activeCard, setActiveCard] = useState<number | null>(null);

    // Content SEO Emerald theme color
    const contentEmerald = "#10b981";

    // Icons by meaning (Technical SEO set, 1 Dec 2026): B2B tech & SaaS = Cloud
    // (was Briefcase), real estate = House (was Laptop), the site standards.
    const solutions = [
        {
            id: "b2b",
            title: <Link href="/services/web-design-development/saas-development-services" className="hover:underline">B2B Technology & SaaS</Link>,
            description: <>High-convert SEO content for B2B lead generation and technical whitepapers. high accuracy for <Link href="/services/web-design-development/fintech-solutions" className="underline underline-offset-2 hover:text-[var(--accent-green-text)] transition-colors">fintech</Link>.</>,
            icon: Cloud,
            color: contentEmerald,
        },
        {
            id: "ecommerce",
            title: <Link href="/services/web-design-development/ecommerce-development-company" className="hover:underline">E-commerce Brands</Link>,
            description: "Strategic SEO content for ecommerce brands including product descriptions and high-intent buying guides.",
            icon: ShoppingBag,
            color: "#3B82F6",
        },
        {
            id: "legal",
            title: <Link href="/services/web-design-development/business-corporate" className="hover:underline">Law Firms</Link>,
            description: "Authoritative SEO content for law firms following strict legal compliance and expertise benchmarks.",
            icon: Gavel,
            color: "#F59E0B",
        },
        {
            id: "health",
            title: <Link href="/services/web-design-development/healthcare-portals" className="hover:underline">Medical Practices</Link>,
            description: "High-trust SEO content for medical practices that meets YMYL (Your Money Your Life) standards.",
            icon: HeartPulse,
            color: "#8B5CF6",
        },
        {
            id: "realestate",
            title: <Link href="/services/web-design-development/real-estate-platforms" className="hover:underline">Real Estate</Link>,
            description: "Hyper-local SEO content for real estate websites to dominate local property searches.",
            icon: House,
            color: "#EC4899",
        },
        {
            id: "education",
            title: <Link href="/services/web-design-development/edtech-lms" className="hover:underline">Education & Non-Profits</Link>,
            description: "SEO content for educational institutions and purpose-driven narratives for non-profits.",
            icon: GraduationCap,
            color: "#06B6D4",
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--background)", borderColor: "#555555" }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div className="text-center mb-10 md:mb-12">
                    {/* Badge */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${contentEmerald}15`,
                            borderColor: `${contentEmerald}40`,
                        }}
                    >
                        <Factory className="w-4 h-4" style={{ color: "var(--accent-green-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-green-text)" }}>
                            Industry Solutions
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Industries We <span style={{ color: "var(--accent-green-text)" }}>Master</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Specialized Content SEO for High-Growth Niches. Our SMEs combine deep industry knowledge with technical SEO precision.
                    </p>
                </div>

                {/* Solutions Grid: equal cards side by side; phone cards fit their
                    text (Technical SEO set, 1 Dec 2026). */}
                <div className="grid md:auto-rows-fr md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {solutions.map((solution, idx) => {
                        const Icon = solution.icon;
                        const isActive = activeCard === idx;

                        return (
                            <div
                                key={solution.id}
                                className="group"
                                onMouseEnter={() => setActiveCard(idx)}
                                onMouseLeave={() => setActiveCard(null)}
                            >
                                {/* Hover (Technical SEO set, 1 Dec 2026): the shadow, the icon's
                                    grow, the faint "0n" number that grew beside it, the title's
                                    slide and the bar that slid in along the bottom are removed.
                                    The border and tile take the card colour; the lift stays. */}
                                <div
                                    className={`
                                        relative h-full p-6 md:p-8 rounded-3xl border transition-all duration-300 overflow-hidden
                                        ${isActive ? "scale-[1.02]" : ""}
                                    `}
                                    style={{
                                        borderColor: isActive ? solution.color : "var(--border-color)",
                                        backgroundColor: "var(--card-bg)",
                                    }}
                                >
                                    <div className="mb-6">
                                        <div
                                            className="w-14 h-14 rounded-2xl flex items-center justify-center transition-colors duration-300"
                                            style={{
                                                backgroundColor: isActive ? solution.color : `${solution.color}15`,
                                            }}
                                        >
                                            <Icon
                                                aria-hidden="true"
                                                className="w-7 h-7 transition-colors duration-300"
                                                style={{
                                                    color: isActive ? "white" : solution.color,
                                                }}
                                            />
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="relative z-10">
                                        <h3
                                            className="text-xl font-bold mb-3"
                                            style={{ color: "var(--foreground)" }}
                                        >
                                            {solution.title}
                                        </h3>
                                        <p
                                            className="leading-relaxed transition-opacity duration-300"
                                            style={{
                                                color: "var(--secondary-text)",
                                                opacity: isActive ? 1 : 0.8
                                            }}
                                        >
                                            {solution.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
