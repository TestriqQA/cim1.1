"use client";

import { useState } from "react";
import { Mail, UserPen, Megaphone, BookMarked, LayoutGrid } from "lucide-react";
import Link from "next/link";

export default function ServiceOverview() {
    const [hoveredId, setHoveredId] = useState<number | null>(null);

    // Link Building Cyan theme color
    const linkCyan = "#06b6d4";

    // Icons by meaning, the same across the page (Technical SEO set, 30 Nov 2026):
    // outreach = Mail, guest posting = UserPen (was FileText; an author writing
    // for another site), Digital PR = Megaphone, resource links = BookMarked (was
    // BookOpen; the same icon as the Resource Page Links card).
    const services = [
        {
            id: 1,
            icon: Mail,
            title: "Outreach Campaigns",
            description: "Strategic outreach to relevant websites and influencers in your niche for natural link acquisition.",
            details: ["Personalized emails", "Relationship building", "Follow-up sequences", "Response tracking"],
        },
        {
            id: 2,
            icon: UserPen,
            title: "Guest Posting",
            description: "High-quality guest articles on authoritative sites with contextual backlinks to your content.",
            details: [<Link key="content" href="/services/seo-services/seo-content-writing-services" className="hover:underline" style={{ color: "var(--secondary-text)" }}>Content creation</Link>, "Site vetting", "Editorial links", "Brand mentions"],
        },
        {
            id: 3,
            icon: Megaphone,
            title: "Digital PR",
            description: "Earn links through newsworthy content, press releases, and media coverage in your industry.",
            details: ["Press releases", "Data studies", "Expert quotes", <Link key="pitching" href="/services/performance-marketing" className="hover:underline" style={{ color: "var(--secondary-text)" }}>Media pitching</Link>],
        },
        {
            id: 4,
            icon: BookMarked,
            title: "Resource Link Building",
            description: "Create linkable assets like guides, tools, and infographics that naturally attract backlinks.",
            details: ["Resource pages", "Link magnets", "Skyscraper content", <Link key="broken" href="/services/seo-services/technical-seo-services" className="hover:underline" style={{ color: "var(--secondary-text)" }}>Broken link reclamation</Link>],
        },
    ];

    return (
        <section
            className="py-16 md:py-20 relative overflow-hidden border-t"
            style={{ backgroundColor: "var(--background)", borderColor: "#555555" }}
        >
            {/* The two pulsing background circles were removed (Technical SEO set,
                30 Nov 2026: no pulsing glows). */}

            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                {/* Header */}
                <div className="text-center mb-10 md:mb-12">
                    {/* Section pill (Technical SEO set, 30 Nov 2026): "Our Services" ->
                        "Our Service", the standard Our Service icon. */}
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6"
                        style={{
                            backgroundColor: `${linkCyan}15`,
                            borderColor: `${linkCyan}40`,
                        }}
                    >
                        <LayoutGrid className="w-4 h-4" style={{ color: linkCyan }} />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-cyan-text)" }}>
                            Our Service
                        </span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Link Building <span style={{ color: "var(--accent-cyan-text)" }}>Services</span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Strategic approaches to acquire high-quality backlinks that boost your authority and rankings.
                    </p>
                </div>

                {/* Services Grid */}
                {/* lg:auto-rows-fr (user, 1 Dec 2026: remove unwanted space): from 1024
                    every row matches; at 768-1023 each row sizes to its own pair (the
                    two cards still match), which cut up to 45px of empty space at 768.
                    Phone cards fit their text. */}
                <div className="grid lg:auto-rows-fr md:grid-cols-2 gap-6">
                    {services.map((service) => {
                        const isHovered = hoveredId === service.id;
                        return (
                            <div
                                key={service.id}
                                onMouseEnter={() => setHoveredId(service.id)}
                                onMouseLeave={() => setHoveredId(null)}
                                className={`h-full p-6 md:p-8 rounded-2xl border transition-all duration-300 motion-reduce:transition-colors ${isHovered ? "-translate-y-1" : ""}`}
                                style={{
                                    backgroundColor: "var(--card-bg)",
                                    borderColor: isHovered ? linkCyan : "var(--border-color)",
                                }}
                            >
                                {/* Hover (Technical SEO set, 30 Nov 2026): the cyan shadow, the
                                    gradient fade, the icon's grow and the decorative corner
                                    arrow are removed. The border and tile take the cyan; the
                                    small lift stays. */}
                                <div
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300"
                                    style={{
                                        backgroundColor: isHovered ? "#155e75" : `${linkCyan}15`,
                                    }}
                                >
                                    <service.icon
                                        aria-hidden="true"
                                        className="w-7 h-7 transition-colors duration-300"
                                        style={{ color: isHovered ? "white" : linkCyan }}
                                    />
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold mb-3" style={{ color: "var(--foreground)" }}>
                                    {service.title}
                                </h3>
                                <p className="mb-4" style={{ color: "var(--secondary-text)" }}>
                                    {service.description}
                                </p>

                                {/* Details: always shown now (they opened only on hover,
                                    which phones can't do, and the opening card made every
                                    equal-height row jump). */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    {service.details.map((detail, idx) => (
                                        <div
                                            key={idx}
                                            className="flex items-center gap-2 text-sm"
                                            style={{ color: "var(--secondary-text)" }}
                                        >
                                            <div
                                                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                                                style={{ backgroundColor: linkCyan }}
                                            />
                                            {detail}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
