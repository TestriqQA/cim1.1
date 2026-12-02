import type { ReactNode } from "react";
import {
    Store,
    Shirt,
    HeartPulse,
    Home,
    Building2,
    Factory,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Colour cards: each industry keeps its colour. `color` is decorative only (top line, tints, hover border);
// text uses the theme token (`text`), and the hover icon fill is a darker shade so white stays >= 4.5:1:
// magenta #c2185b 5.9:1, purple #9d2b6b 7.0:1, orange #c2410c 5.2:1, violet #6b2d96 8.6:1, indigo #3049c9 7.2:1.
// Icons: Fashion & Beauty = Shirt (was Palette, which the Process uses for creative work), Healthcare = HeartPulse
// (was Heart, which means engagement in the hero), Real Estate = Home (was Shirt), B2B & Tech = Building2 (was Sparkles,
// which means trend agility in Why Choose Us).
type Solution = {
    icon: LucideIcon;
    key: string;
    title: ReactNode;
    description: ReactNode;
    features: string[];
    color: string;
    text: string;
    hoverBorder: string;
    hoverFill: string;
};

const solutions: Solution[] = [
    {
        icon: Store,
        key: "ecommerce",
        title: <Link href="/services/web-design-development/ecommerce-development-company" className="hover:underline text-inherit">E-commerce & D2C</Link>,
        description: "Instagram Shop Setup, Shoppable Posts. Driving product discovery and high-intent sales conversions.",
        features: ["Return on Ad Spend (ROAS)", "Full-Funnel Ad Strategy", "UGC Integration", "Shoppable Reels"],
        color: "#E1306C",
        text: "var(--accent-instagram-text)",
        hoverBorder: "hover:!border-[#E1306C]",
        hoverFill: "group-hover:!bg-[#c2185b]",
    },
    {
        icon: Shirt,
        key: "fashion",
        title: <Link href="/services/web-design-development/shopify-development-services" className="hover:underline text-inherit">Fashion & Beauty</Link>,
        description: "Influencer Partnerships, Aesthetic Consistency. Showcase products with trend-driven visual storytelling.",
        features: ["Brand Recognition", "Aesthetic Curation", "Tutorial Reels", "Influencer Collabs"],
        color: "#C13584",
        text: "var(--accent-violet-text)",
        hoverBorder: "hover:!border-[#C13584]",
        hoverFill: "group-hover:!bg-[#9d2b6b]",
    },
    {
        icon: HeartPulse,
        key: "healthcare",
        title: <Link href="/services/web-design-development/healthcare-portals" className="hover:underline text-inherit">Healthcare & Medical</Link>,
        description: "Educational Content, Trust Signals, Compliance. Building patient community through credible content.",
        features: ["Patient Appointments", "Medical Compliance", "Trust-Building Assets", "Live Q&As"],
        color: "#F77737",
        text: "var(--accent-orange-text)",
        hoverBorder: "hover:!border-[#F77737]",
        hoverFill: "group-hover:!bg-[#c2410c]",
    },
    {
        icon: Home,
        key: "real-estate",
        title: <Link href="/services/web-design-development/real-estate-platforms" className="hover:underline text-inherit">Real Estate & Luxury</Link>,
        description: "High-End Product Showcases, Visual Storytelling. Crafting aspirational content for premium audiences.",
        features: ["Inquiry Volume", "Visual Brand Strategy", "Lifestyle Imagery", "Case Studies"],
        color: "#833AB4",
        text: "var(--accent-violet-text)",
        hoverBorder: "hover:!border-[#833AB4]",
        hoverFill: "group-hover:!bg-[#6b2d96]",
    },
    {
        icon: Building2,
        key: "b2b",
        title: <Link href="/services/web-design-development/business-corporate" className="hover:underline text-inherit">B2B & Tech</Link>,
        description: "Thought Leadership, Case Studies, Lead Magnets. Positioning your brand as an industry authority.",
        features: ["High-Quality Leads", "Whitepaper Content", "LinkedIn Cross-promotion", "Webinar Outreach"],
        color: "#405DE6",
        text: "var(--accent-indigo-text)",
        hoverBorder: "hover:!border-[#405DE6]",
        hoverFill: "group-hover:!bg-[#3049c9]",
    },
];

export default function SolutionTypes() {
    return (
        <section className="py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: "var(--background)" }}>
            <div className="mx-auto px-4 sm:px-6 md:px-12 xl:px-20 relative z-10">
                <div className="text-center mb-10 md:mb-12">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6"
                        style={{ backgroundColor: "rgba(225, 48, 108, 0.1)", borderColor: "rgba(225, 48, 108, 0.3)" }}
                    >
                        <Factory className="w-4 h-4" style={{ color: "var(--accent-instagram-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-instagram-text)" }}>Industry Solutions</span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Instagram for Your Industry:{" "}
                        <span style={{ color: "var(--accent-instagram-text)" }}>Precision Targeting</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Whether you need local Instagram marketing services for retail stores or a B2B Instagram marketing strategy for lead generation, our industry-specific blueprints deliver results.
                    </p>
                </div>

                <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                    {solutions.map(({ icon: Icon, key, title, description, features, color, text, hoverBorder, hoverFill }) => (
                        <li key={key}>
                            <article
                                className={`group relative h-full flex flex-col p-5 sm:p-6 md:p-8 rounded-3xl border overflow-hidden transition-colors duration-200 ${hoverBorder}`}
                                style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--border-color)" }}
                            >
                                {/* Colour line on top */}
                                <span className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: color }} aria-hidden="true" />

                                <div className="flex items-center gap-3 mb-4">
                                    <div
                                        className={`w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center transition-colors duration-200 group-hover:!text-white ${hoverFill}`}
                                        style={{ backgroundColor: `${color}1F`, color: text }}
                                    >
                                        <Icon className="w-6 h-6" aria-hidden="true" />
                                    </div>
                                    <h3 className="text-lg md:text-xl font-bold leading-snug" style={{ color: "var(--foreground)" }}>
                                        {title}
                                    </h3>
                                </div>

                                <p className="flex-1 text-sm sm:text-base leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                                    {description}
                                </p>

                                <ul className="mt-5 pt-5 border-t flex flex-wrap gap-2" style={{ borderColor: "var(--border-color)" }}>
                                    {features.map((feature) => (
                                        <li
                                            key={feature}
                                            className="px-3 py-1 rounded-full text-xs sm:text-sm font-medium"
                                            style={{ backgroundColor: `${color}14`, color: text }}
                                        >
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
