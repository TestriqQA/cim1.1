"use client";

import Link from "next/link";
import { Search, PenTool, Clapperboard, Target, Play, BarChart2, Workflow } from "lucide-react";

export default function Process() {
    // YouTube brand colors
    const youtubeRed = "#FF0000";

    const steps = [
        {
            id: 1,
            icon: Search,
            title: <Link href="/services/seo-services" className="hover:text-[var(--primary)] transition-colors">Audience Research</Link>,
            description: "Deep dive into viewer behaviors, interests, and competitor channels.",
            deliverables: ["Audience personas", "Keyword analysis", "Placement lists"],
        },
        {
            id: 2,
            icon: PenTool,
            title: "Script & Storyboard",
            description: "Crafting compelling narratives designed to hook viewers in 5 seconds.",
            deliverables: ["Video scripts", "Storyboards", "Visual style guide"],
        },
        {
            id: 3,
            icon: Clapperboard,
            title: <Link href="/services/social-media-marketing-services/video-marketing-agency" className="hover:text-[var(--primary)] transition-colors">Production & Editing</Link>,
            description: "Creating high-quality video assets optimized for all devices.",
            deliverables: ["Raw footage", "Motion graphics", "Sound design"],
        },
        {
            id: 4,
            icon: Target,
            title: "Campaign Setup",
            description: "Structuring campaigns with precise targeting and bidding strategies.",
            deliverables: ["Campaign structure", "Audience segments", "Conversion tracking"],
        },
        {
            id: 5,
            icon: Play,
            title: "Launch & Iterate",
            description: "Going live and continuously testing creatives and audiences.",
            deliverables: ["A/B testing", "Bid adjustments", "Creative refresh"],
        },
        {
            id: 6,
            icon: BarChart2,
            title: <Link href="/blog/data-analytics-insights-action" className="hover:text-[var(--primary)] transition-colors">Analysis & Scaling</Link>,
            description: "Detailed reporting and scale-up strategies for topperformers.",
            deliverables: ["Performance reports", "ROI analysis", "Scaling plan"],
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
                    {/* Section pill (was a plain uppercase label; wording kept), the standard Process icon. */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6"
                        style={{
                            backgroundColor: `${youtubeRed}15`,
                            borderColor: `${youtubeRed}40`,
                        }}
                    >
                        <Workflow className="w-4 h-4" style={{ color: "var(--accent-red-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-red-text)" }}>
                            Our Workflow
                        </span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Video Advertising{" "}
                        <span
                            className="text-transparent bg-clip-text"
                            style={{ backgroundImage: `linear-gradient(to right, ${youtubeRed}, #ff4444)` }}
                        >
                            Process
                        </span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        From script to scale, we handle every aspect of your YouTube campaigns.
                    </p>
                </div>

                {/* Numbered step grid (as the approved Google Ads Process).
                    Replaces the zig-zag timeline, where every desktop card filled
                    one half and left the other half empty. Each card: step number
                    and icon on one line, title, description (flex-1) and the 3
                    deliverables as chips on the bottom line. Hover is calm: red
                    border, icon tile fills #c5221f. Cards in a row share its height. */}
                <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {steps.map((step) => {
                        const Icon = step.icon;
                        return (
                            <li
                                key={step.id}
                                className="group h-full flex flex-col p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-[#FF0000]/60"
                                style={{ backgroundColor: "var(--background)" }}
                            >
                                <div className="flex items-center justify-between mb-5">
                                    <span className="text-4xl font-bold leading-none tabular-nums" style={{ color: "var(--accent-red-text)" }}>
                                        <span className="sr-only">Step </span>
                                        {String(step.id).padStart(2, "0")}
                                    </span>
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[#c5221f]"
                                        style={{ backgroundColor: `${youtubeRed}15` }}
                                    >
                                        <Icon aria-hidden="true" className="w-6 h-6 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: "var(--accent-red-text)" }} />
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
                                    {step.title}
                                </h3>
                                <p className="leading-relaxed mb-5 flex-1" style={{ color: "var(--secondary-text)" }}>
                                    {step.description}
                                </p>
                                <ul className="flex flex-wrap gap-2">
                                    {step.deliverables.map((item) => (
                                        <li
                                            key={item}
                                            className="px-3 py-1 rounded-full text-xs font-medium border"
                                            style={{
                                                borderColor: `${youtubeRed}40`,
                                                color: "var(--accent-red-text)",
                                                backgroundColor: `${youtubeRed}10`,
                                            }}
                                        >
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}
