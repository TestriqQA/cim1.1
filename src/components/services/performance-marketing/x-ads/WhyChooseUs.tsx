"use client";

import { Users, TrendingUp, ShieldCheck, Zap, Trophy } from "lucide-react";

export default function WhyChooseUs() {

    const reasons = [
        {
            title: "Exclusive Audience",
            description: "Reach influential users who aren't active on other social platforms.",
            icon: Users,
        },
        {
            title: "#1 for Discovery",
            description: "X is the primary source for breaking news and product launches.",
            icon: TrendingUp,
        },
        {
            title: "Brand Safety",
            description: "Advanced controls to ensure your ads appear in safe contexts.",
            icon: ShieldCheck,
        },
        {
            title: "High Velocity",
            description: "The fastest way to spread a message globally.",
            icon: Zap,
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t border-gray-400 dark:border-gray-800"
            style={{
                backgroundColor: "var(--background)",
            }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                {/* Header */}
                <div className="text-center mb-10 md:mb-12">
                    {/* Badge (wording kept) */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: "color-mix(in srgb, var(--foreground) 8%, transparent)",
                            borderColor: "color-mix(in srgb, var(--foreground) 22%, transparent)",
                        }}
                    >
                        <Trophy className="w-4 h-4" style={{ color: "var(--foreground)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                            The X Factor
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        The X Factor
                    </h2>
                </div>

                {/* Light feature grid (as on Google Ads Why Choose Us): the items sit
                    on the section background, split by 1px lines. Removed: the right
                    panel's three vague bars ("Higher", "Higher", "High") and the
                    "GARM Safety Standards / Certified Brand Safety Partner" badge
                    (GARM was discontinued in August 2024; the claim was unverified). */}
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
                                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[var(--foreground)]"
                                    style={{ backgroundColor: "color-mix(in srgb, var(--foreground) 8%, transparent)" }}
                                >
                                    <Icon aria-hidden="true" className="w-6 h-6 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-[var(--background)]" style={{ color: "var(--foreground)" }} />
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
