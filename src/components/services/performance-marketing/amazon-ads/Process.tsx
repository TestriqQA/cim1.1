"use client";

import Link from "next/link";
import { Search, Package, Network, Gavel, Shield, TrendingUp, Workflow } from "lucide-react";

export default function Process() {
    // Amazon brand color
    const amazonOrange = "#FF9900";

    // Icons: Campaign Structure Network (was Zap), Bid Management Gavel (was
    // TrendingUp; same as the Bid & PPC tech column), Brand Defense Shield (was
    // Award; same as the Brand Defense solution), Scale & Grow TrendingUp (was
    // BarChart2; growth, as Sales Growth). These steps have no detail lists,
    // so the cards have no chips line.
    const steps = [
        {
            id: 1,
            icon: Search,
            title: "Listing Audit",
            description: <>Deep dive into product content, <Link href="/services/seo-services" className="underline underline-offset-2 hover:text-[var(--primary)] transition-colors">SEO keywords</Link>, and conversion rate readiness.</>,
        },
        {
            id: 2,
            icon: Package,
            title: <Link href="/services/seo-services/ecommerce-seo-services" className="hover:text-[var(--primary)] transition-colors">Retail Readiness</Link>,
            description: "Optimizing titles, bullets, images, and A+ content for maximum conversion.",
        },
        {
            id: 3,
            icon: Network,
            title: "Campaign Structure",
            description: "Building a granular account structure for portfolio-level control.",
        },
        {
            id: 4,
            icon: Gavel,
            title: "Bid Management",
            description: "Aggressive bid testing to find the sweet spot between volume and ACOS.",
        },
        {
            id: 5,
            icon: Shield,
            title: "Brand Defense",
            description: "Strategies to block competitors from stealing your product page traffic.",
        },
        {
            id: 6,
            icon: TrendingUp,
            title: "Scale & Grow",
            description: "Expanding into new categories and ad formats like display, video, and audio.",
        },
    ];

    return (
        <section
            id="process"
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--card-bg)", borderColor: "#555555" }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div className="text-center mb-10 md:mb-12">
                    {/* Section pill (was a plain "Our Workflow" eyebrow; wording kept). */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6"
                        style={{
                            backgroundColor: `${amazonOrange}15`,
                            borderColor: `${amazonOrange}40`,
                        }}
                    >
                        <Workflow className="w-4 h-4" style={{ color: "var(--accent-orange-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-orange-text)" }}>
                            Our Workflow
                        </span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Path to{" "}
                        <span style={{ color: "var(--accent-orange-text)" }}>
                            Best Seller
                        </span>
                    </h2>
                </div>

                {/* Numbered step grid (as the approved Google Ads Process). Replaces
                    the zig-zag timeline with rotated nodes and corner ribbons, where
                    every desktop card filled one half and left the other half empty.
                    Each card: step number and icon on one line, title, description.
                    Hover is calm: orange border, icon tile fills. */}
                <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {steps.map((step) => {
                        const Icon = step.icon;
                        return (
                            <li
                                key={step.id}
                                className="group h-full flex flex-col p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-(--rd-accent)/60"
                                style={{ backgroundColor: "var(--background)" }}
                            >
                                <div className="flex items-center justify-between mb-5">
                                    <span className="text-4xl font-bold leading-none tabular-nums" style={{ color: "var(--accent-orange-text)" }}>
                                        <span className="sr-only">Step </span>
                                        {String(step.id).padStart(2, "0")}
                                    </span>
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[#a93c9d]"
                                        style={{ backgroundColor: `${amazonOrange}15` }}
                                    >
                                        <Icon aria-hidden="true" className="w-6 h-6 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: "var(--accent-orange-text)" }} />
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
                                    {step.title}
                                </h3>
                                <p className="leading-relaxed flex-1" style={{ color: "var(--secondary-text)" }}>
                                    {step.description}
                                </p>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}
