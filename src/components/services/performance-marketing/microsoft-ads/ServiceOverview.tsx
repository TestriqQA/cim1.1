"use client";

import Link from "next/link";
import { Search, Globe, UserCheck, ShoppingBag, Store, Laptop, LayoutGrid } from "lucide-react";

export default function ServiceOverview() {
    // Microsoft brand colors
    const msBlue = "#0078D4";
    const msGreen = "#107C10";
    const msYellow = "#FFB900";
    const msRed = "#D83B01";
    const linkedinBlue = "#0077B5";

    // Map brand hue → theme-aware text token (WCAG-safe in light & dark)
    const textAccent = (c: string) =>
        c === msBlue ? "var(--accent-microsoft-text)" :
        c === msGreen ? "var(--accent-green-text)" :
        c === msYellow ? "var(--accent-amber-text)" :
        c === msRed ? "var(--accent-orange-text)" :
        c === linkedinBlue ? "var(--accent-linkedin-text)" : c;

    // "fill" is the icon tile's hover colour, a darker shade of the card's
    // colour so the white icon stays >= 4.5:1 (#005A9E 7.1:1, #107C10 5.4:1,
    // #8a5a00 6.0:1, #a52e00 6.9:1, #005e93 6.9:1). Local Inventory uses Store
    // (was PieChart), the same icon as its hero tile.
    const services = [
        {
            icon: Search,
            title: <Link href="/services/performance-marketing" className="hover:text-[var(--primary)] transition-colors">Search Ads</Link>,
            description: "Capture high-intent traffic on Bing, Yahoo, and AOL search results.",
            color: msBlue,
            fill: "#005A9E",
        },
        {
            icon: Globe,
            title: "Audience Network",
            description: "Extend reach to premium sites like MSN, Outlook, and Edge.",
            color: msGreen,
            fill: "#107C10",
        },
        {
            icon: UserCheck,
            title: <Link href="/services/performance-marketing/linkedin-ads" className="hover:text-[var(--primary)] transition-colors">LinkedIn Profile Targeting</Link>,
            description: "Target users based on LinkedIn profile data (Job Function, Industry).",
            color: linkedinBlue, // LinkedIn Blue
            fill: "#005e93",
        },
        {
            icon: ShoppingBag,
            title: "Shopping Campaigns",
            description: "Showcase products visually with productive listings ads.",
            color: msYellow,
            fill: "#8a5a00",
        },
        {
            icon: Laptop,
            title: "Multimedia Ads",
            description: "Engage users with rich visual ads on right-hand rails.",
            color: msRed,
            fill: "#a52e00",
        },
        {
            icon: Store,
            title: "Local Inventory",
            description: "Drive foot traffic by showcasing in-store availability.",
            color: msBlue,
            fill: "#005A9E",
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
                    {/* Section pill (every section gets one), the standard Our Service icon. */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border"
                        style={{
                            backgroundColor: `${msBlue}15`,
                            borderColor: `${msBlue}40`,
                        }}
                    >
                        <LayoutGrid className="w-4 h-4" style={{ color: "var(--accent-microsoft-text)" }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-microsoft-text)" }}>
                            Our Service
                        </span>
                    </div>

                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        More Than Just{" "}
                        <span
                            style={{ color: "var(--accent-microsoft-text)" }}
                        >
                            Search
                        </span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Leverage the full power of the Microsoft Advertising ecosystem.
                    </p>
                </div>

                {/* Open cards (as the approved Google Ads Our Service). Icon tile,
                    title, description. These cards have no highlights list, so
                    there is no divider or ticks. Removed: the lift + scale, the
                    coloured shadow, the side accent bar and useState. Hover is
                    calm: the border takes the card's colour and the icon tile
                    fills with a darker shade. */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, idx) => {
                        const Icon = service.icon;
                        return (
                            <div
                                key={idx}
                                className="group h-full flex flex-col p-6 md:p-8 rounded-2xl border border-[var(--border-color)] transition-colors duration-300 motion-reduce:transition-none hover:border-[var(--svc-color)]"
                                style={{ backgroundColor: "var(--card-bg)", ["--svc-color" as string]: `${service.color}99`, ["--svc-fill" as string]: service.fill }}
                            >
                                <div
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-colors duration-300 motion-reduce:transition-none group-hover:!bg-[var(--svc-fill)]"
                                    style={{ backgroundColor: `${service.color}15` }}
                                >
                                    <Icon aria-hidden="true" className="w-7 h-7 transition-colors duration-300 motion-reduce:transition-none group-hover:!text-white" style={{ color: textAccent(service.color) }} />
                                </div>

                                <h3 className="text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
                                    {service.title}
                                </h3>
                                <p className="leading-relaxed flex-1" style={{ color: "var(--secondary-text)" }}>
                                    {service.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
