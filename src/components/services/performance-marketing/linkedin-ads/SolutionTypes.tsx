"use client";

import Link from "next/link";
import { Building2, Magnet, GraduationCap, UserSearch, Target, Lightbulb, Puzzle } from "lucide-react";

export default function SolutionTypes() {
    // LinkedIn brand color (section pill)
    const linkedInBlue = "#0a66c2";

    // One colour per row, picked by its heading (as on the approved Google Ads
    // page; the six LinkedIn blues were near-identical). color = tile tint and
    // hover border, text = the site's light/dark-safe text token for the icon,
    // fill = the tile's hover fill (white icon >= 5:1).
    const palette = {
        indigo: { color: "#6366f1", text: "var(--accent-indigo-text)", fill: "#4338ca" }, // Enterprise Sales: corporate
        green: { color: "#22c55e", text: "var(--accent-green-text)", fill: "#15803d" }, // B2B Lead Generation: conversions
        amber: { color: "#f59e0b", text: "var(--accent-amber-text)", fill: "#b45309" }, // Education & Training: learning
        teal: { color: "#14b8a6", text: "var(--accent-teal-text)", fill: "#0f766e" }, // Recruitment Ads: people, talent
        red: { color: "#ef4444", text: "var(--accent-red-text)", fill: "#b91c1c" }, // Account-Based Marketing: bullseye
        violet: { color: "#8b5cf6", text: "var(--accent-violet-text)", fill: "#6d28d9" }, // Thought Leadership: ideas
    };

    // Icons match their heading: B2B Lead Generation Magnet (was Briefcase, the
    // old pill icon), Recruitment Ads UserSearch (was Users), Thought Leadership
    // Lightbulb (was Megaphone). "Follower Lookalikes" -> "Predictive Audiences":
    // LinkedIn retired Lookalike Audiences in February 2024 and points
    // advertisers to Predictive Audiences instead.
    const solutions = [
        {
            icon: Building2,
            title: "Enterprise Sales",
            description: "Reach C-suite executives and enterprise decision-makers.",
            targeting: ["Company Size: 1000+", "Seniority: Director+", "Industry targeting"],
            accent: palette.indigo,
        },
        {
            icon: Magnet,
            title: <Link href="/services/performance-marketing" className="hover:text-[var(--primary)] transition-colors">B2B Lead Generation</Link>,
            description: "Generate high-quality leads with Lead Gen Forms.",
            targeting: ["Job Function", "Skills targeting", "Company targeting"],
            accent: palette.green,
        },
        {
            icon: GraduationCap,
            title: "Education & Training",
            description: "Promote courses, certifications, and professional development.",
            targeting: ["Degrees", "Fields of Study", "Member Schools"],
            accent: palette.amber,
        },
        {
            icon: UserSearch,
            title: "Recruitment Ads",
            description: "Attract top talent with jobs ads and employer branding.",
            targeting: ["Skills", "Experience", "Current Companies"],
            accent: palette.teal,
        },
        {
            icon: Target,
            title: "Account-Based Marketing",
            description: "Target specific companies with personalized campaigns.",
            targeting: ["Company Lists", "Contact Targeting", "Website Retargeting"],
            accent: palette.red,
        },
        {
            icon: Lightbulb,
            title: <Link href="/services/web-design-development/branding-services" className="hover:text-[var(--primary)] transition-colors">Thought Leadership</Link>,
            description: "Build authority with sponsored content and articles.",
            targeting: ["Predictive Audiences", "Engagement Retargeting", "Interest targeting"],
            accent: palette.violet,
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--card-bg)", borderColor: "#555555" }}
        >
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                {/* Header */}
                <div className="text-center mb-10 md:mb-12">
                    {/* Badge (wording kept; the standard Solutions icon) */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${linkedInBlue}15`,
                            borderColor: `${linkedInBlue}40`,
                        }}
                    >
                        <Puzzle className="w-4 h-4" style={{ color: "var(--accent-linkedin-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-linkedin-text)" }}>
                            B2B Solutions
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        B2B <span style={{ color: "var(--accent-linkedin-text)" }}>Solutions</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Tailored strategies for every B2B marketing objective.
                    </p>
                </div>

                {/* Wide rows (ported from the approved Google Ads Our Solutions).
                    Replaces the animated-border cards with their scale, icon lift
                    and sliding targeting lines. Icon tile on the left (on top below
                    640px); title, description and the targeting options as chips on
                    the bottom line. Hover is calm: border in the row's colour, icon
                    tile fills. 2 columns from 1024; rows in a line share its height. */}
                <div className="grid lg:grid-cols-2 gap-6">
                    {solutions.map((solution, idx) => {
                        const Icon = solution.icon;
                        return (
                            <div
                                key={idx}
                                className="group h-full flex flex-col sm:flex-row gap-4 sm:gap-5 p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-[var(--sol-color)]"
                                style={{ backgroundColor: "var(--background)", ["--sol-color" as string]: `${solution.accent.color}99`, ["--sol-fill" as string]: solution.accent.fill }}
                            >
                                <div
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[var(--sol-fill)]"
                                    style={{ backgroundColor: `${solution.accent.color}15` }}
                                >
                                    <Icon aria-hidden="true" className="w-7 h-7 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: solution.accent.text }} />
                                </div>

                                <div className="min-w-0 flex-1 flex flex-col">
                                    <h3 className="text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
                                        {solution.title}
                                    </h3>
                                    <p className="leading-relaxed mb-4 flex-1" style={{ color: "var(--secondary-text)" }}>
                                        {solution.description}
                                    </p>
                                    <ul className="flex flex-wrap gap-2">
                                        {solution.targeting.map((target) => (
                                            <li
                                                key={target}
                                                className="px-3 py-1 rounded-full text-xs font-medium border border-[var(--border-color)]"
                                                style={{ color: "var(--foreground)", backgroundColor: "var(--card-bg)" }}
                                            >
                                                {target}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
