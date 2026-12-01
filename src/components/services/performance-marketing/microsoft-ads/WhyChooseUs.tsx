"use client";

import Link from "next/link";
import { Wallet, Banknote, Zap, Award, Trophy } from "lucide-react";

export default function WhyChooseUs() {
    const msBlue = "#0078D4";

    // Higher Purchasing Power uses Banknote (was Users, which Our Solutions
    // uses for Audience Intelligence).
    const reasons = [
        {
            title: "Lower CPCs",
            description: "Often 30-40% lower cost-per-click compared to Google Ads, maximizing your budget efficiency.",
            icon: Wallet,
        },
        {
            title: "Higher Purchasing Power",
            description: "Microsoft Search Network users tend to have higher household incomes and spend more online.",
            icon: Banknote,
        },
        {
            title: "Less Competition",
            description: "Gain visibility in a less saturated marketplace, achieving better ad positions for your keywords.",
            icon: Zap,
        },
        {
            title: <Link href="/services/performance-marketing" className="hover:text-[var(--primary)] transition-colors">Exclusive Partners</Link>,
            description: "Ads appear on trusted sites like Wall Street Journal, AOL, and InfoSpace.",
            icon: Award,
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--background)", borderColor: "#555555" }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                {/* Header */}
                <div className="text-center mb-10 md:mb-12">
                    {/* Badge */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${msBlue}15`,
                            borderColor: `${msBlue}40`,
                        }}
                    >
                        <Trophy className="w-4 h-4" style={{ color: "var(--accent-microsoft-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-microsoft-text)" }}>
                            Why Choose Microsoft
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold" style={{ color: "var(--foreground)" }}>
                        Why Choose{" "}
                        <span
                            style={{ color: "var(--accent-microsoft-text)" }}
                        >
                            Microsoft?
                        </span>
                    </h2>
                </div>

                {/* Light feature grid (as the approved Google Ads Why Choose Us).
                    No boxes: the four items sit on the section background, split
                    by 1px lines (the grid's gap shows the border colour behind
                    them). Each item: icon tile, title, description. Removed: the
                    icon grow + glow, and the right-hand stat panel, whose bars
                    had made-up widths and unverifiable figures ("24%" desktop
                    share, "60M+" reach, "Lower" CPC at 35%) plus the vague
                    "Trusted by Global Enterprises" tick. */}
                <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-px bg-[var(--border-color)]">
                    {reasons.map((reason, idx) => {
                        const Icon = reason.icon;
                        return (
                            <div
                                key={idx}
                                className="group p-6 md:p-8"
                                style={{ backgroundColor: "var(--background)" }}
                            >
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[#005A9E]"
                                    style={{ backgroundColor: `${msBlue}15` }}
                                >
                                    <Icon aria-hidden="true" className="w-6 h-6 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: "var(--accent-microsoft-text)" }} />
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
