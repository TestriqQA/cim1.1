"use client";

import Link from "next/link";
import { Award, Trophy, BarChart, Clock, Target, Users, Eye } from "lucide-react";

export default function WhyChooseUs() {
    const youtubeRed = "#FF0000";

    // Icons: Video Experts Award (was Trophy, the section pill's icon);
    // Transparent Shield (was CheckCircle, read as a tick; Shield is the
    // transparent-reporting icon on Google Ads).
    const reasons = [
        {
            icon: Award,
            title: "Video Experts",
            description: "Specialized team of video strategists and editors.",
        },
        {
            icon: Target,
            title: "Precise Targeting",
            description: "Advanced audience segmentation and placement targeting.",
        },
        {
            icon: BarChart,
            title: <Link href="/blog/data-analytics-insights-action" className="hover:text-[var(--primary)] transition-colors">Data-Driven</Link>,
            description: "Optimization based on view rate, CTR, and conversions.",
        },
        {
            icon: Users,
            title: "Full Funnel",
            description: "Strategies for awareness, consideration, and action.",
        },
        {
            icon: Clock,
            title: "Fast Turnaround",
            description: "Quick creative iteration and campaign launches.",
        },
        {
            icon: Eye,
            title: "Transparent",
            description: "Clear reporting on where your budget is going.",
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
                            backgroundColor: `${youtubeRed}15`,
                            borderColor: `${youtubeRed}40`,
                        }}
                    >
                        <Trophy className="w-4 h-4" style={{ color: "var(--accent-red-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-red-text)" }}>
                            Why Choose Us
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Why Choose{" "}
                        <span
                            className="text-transparent bg-clip-text"
                            style={{ backgroundImage: `linear-gradient(to right, ${youtubeRed}, #ff4444)` }}
                        >
                            Us?
                        </span>
                    </h2>
                </div>

                {/* Light feature grid (as the approved Google Ads Why Choose Us).
                    No boxes: the six items sit on the section background, split by
                    1px lines (the grid's gap shows the border colour behind them).
                    Each item: icon tile, title, description. Removed: the lift,
                    shadow and useState hover. (These items have no highlight, so
                    there is no small label.) */}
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
                                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[#c5221f]"
                                    style={{ backgroundColor: `${youtubeRed}15` }}
                                >
                                    <Icon aria-hidden="true" className="w-6 h-6 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: "var(--accent-red-text)" }} />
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
