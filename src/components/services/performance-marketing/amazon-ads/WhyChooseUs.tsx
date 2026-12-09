"use client";

import Link from "next/link";
import { ShieldCheck, TrendingUp, DollarSign, Funnel, Award, Zap, Trophy } from "lucide-react";

export default function WhyChooseUs() {
    // Amazon brand color
    const amazonOrange = "#FF9900";

    // Full-Funnel Strategy is Funnel (was Users). These items have no highlight
    // labels, so there is no small label line.
    const reasons = [
        {
            icon: ShieldCheck,
            title: "Amazon Verified Partner",
            description: "Certified experts with access to beta features and dedicated support.",
        },
        {
            icon: TrendingUp,
            title: <Link href="/services/performance-marketing" className="hover:text-[var(--primary)] transition-colors">Profitable Growth</Link>,
            description: "Focus on increasing Net Profit, not just vanity revenue metrics.",
        },
        {
            icon: DollarSign,
            title: "TACOS Optimization",
            description: "Managing Total ACOS to ensure long-term brand health.",
        },
        {
            icon: Funnel,
            title: "Full-Funnel Strategy",
            description: "From video and streaming TV awareness to bottom-of-funnel conversion.",
        },
        {
            icon: Award,
            title: "Category Leaders",
            description: "Proven track record of building Best Seller status brands.",
        },
        {
            icon: Zap,
            title: "Tech-Enabled",
            description: "Using proprietary API tools for real-time bid adjustments.",
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--background)", borderColor: "#555555" }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div className="text-center mb-10 md:mb-12">
                    {/* Badge (wording kept; standard Why Choose Us icon, was Handshake) */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${amazonOrange}15`,
                            borderColor: `${amazonOrange}40`,
                        }}
                    >
                        <Trophy className="w-4 h-4" style={{ color: "var(--accent-orange-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-orange-text)" }}>
                            Why Partner With Us
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Why Partner{" "}
                        <span style={{ color: "var(--accent-orange-text)" }}>
                            With Us?
                        </span>
                    </h2>
                </div>

                {/* Light feature grid (as the approved Google Ads Why Choose Us). No
                    boxes: the six items sit on the section background, split by 1px
                    lines (the grid's gap shows the border colour behind them). Each
                    item: icon tile, title, description. Removed: the lift + shadow
                    on hover, the hover useState and the 5-star rating row on every
                    card (decorative; read as a customer rating that isn't one). */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--border-color)]">
                    {reasons.map((reason, idx) => {
                        const Icon = reason.icon;
                        return (
                            <div
                                key={idx}
                                className="group p-6 md:p-8"
                                style={{ backgroundColor: "var(--background)" }}
                            >
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[#c2410c]"
                                    style={{ backgroundColor: `${amazonOrange}15` }}
                                >
                                    <Icon aria-hidden="true" className="w-6 h-6 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: "var(--accent-orange-text)" }} />
                                </div>
                                <h3 className="text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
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
