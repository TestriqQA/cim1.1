import type { ReactNode } from "react";
import {
    ShoppingBag,
    Monitor,
    HeartPulse,
    Home,
    Briefcase,
    Sparkles,
    Factory,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Colour cards. The old cards alternated two YouTube reds, so each sector now gets its own colour by meaning
// (finance green, property orange, startups violet, SaaS indigo, retail sky, health teal). `color` is decorative
// only (top line, tints, hover border); text uses the theme token (`text`), and the hover icon fill is a darker
// shade so white stays >= 4.5:1: green #047857 5.5:1, orange #c2410c 5.2:1, violet #7e22ce 7.0:1,
// indigo #4338ca 7.9:1, sky #0369a1 5.9:1, teal #0f766e 5.5:1.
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
        icon: Briefcase,
        key: "financial",
        title: <Link href="/services/web-design-development/fintech-solutions" className="hover:underline text-inherit">Financial Services</Link>,
        description: "High-trust content for fintech & banking. We build authoritativeness through expert interviews.",
        // was "40% lead volume boost" (unverified number)
        features: ["Compliance-ready video", "Expert interviews", "Educational series", "Lead volume boost"],
        color: "#10B981",
        text: "var(--accent-green-text)",
        hoverBorder: "hover:!border-[#10B981]",
        hoverFill: "group-hover:!bg-[#047857]",
    },
    {
        icon: Home,
        key: "real-estate",
        title: <Link href="/services/web-design-development/real-estate-platforms" className="hover:underline text-inherit">Real Estate Agents</Link>,
        description: "Immersive property tours and neighborhood spotlights optimized for local search dominance.",
        features: ["Immersive tours", "Local SEO optimization", "Neighborhood spotlights", "Lead-gen funnels"],
        color: "#F97316",
        text: "var(--accent-orange-text)",
        hoverBorder: "hover:!border-[#F97316]",
        hoverFill: "group-hover:!bg-[#c2410c]",
    },
    {
        icon: Sparkles,
        key: "startups",
        title: "Growth for Startups",
        description: "Agile, cost-effective models allowing startups to compete with giants through creative disruption.",
        features: ["2026 pricing models", "Rapid scaling tactics", "Creative disruption", "Brand voice design"],
        color: "#A855F7",
        text: "var(--accent-violet-text)",
        hoverBorder: "hover:!border-[#A855F7]",
        hoverFill: "group-hover:!bg-[#7e22ce]",
    },
    {
        icon: Monitor,
        key: "saas",
        title: <Link href="/services/web-design-development/saas-development-services" className="hover:underline text-inherit">B2B Tech & SaaS</Link>,
        description: "Deep-dive demos and founder-led thought leadership. Teams that understand technical product-market fit.",
        features: ["Software demos", "Founder-led content", "Technical SEO", "Trial-to-paid funnels"],
        color: "#6366F1",
        text: "var(--accent-indigo-text)",
        hoverBorder: "hover:!border-[#6366F1]",
        hoverFill: "group-hover:!bg-[#4338ca]",
    },
    {
        icon: ShoppingBag,
        key: "ecommerce",
        title: <Link href="/services/web-design-development/ecommerce-development-company" className="hover:underline text-inherit">Ecommerce & Retail</Link>,
        description: "Drive direct sales with shoppable ads and high-intent audience targeting.",
        features: ["Shoppable integrations", "Product feed ads", "High-intent targeting", "ROAS optimization"],
        color: "#0EA5E9",
        text: "var(--accent-sky-text)",
        hoverBorder: "hover:!border-[#0EA5E9]",
        hoverFill: "group-hover:!bg-[#0369a1]",
    },
    {
        icon: HeartPulse,
        key: "health",
        title: <Link href="/services/web-design-development/healthcare-portals" className="hover:underline text-inherit">Health & Wellness</Link>,
        description: "Build trust with informative videos, client transformations, and expert advice.",
        features: ["Patient stories", "Expert AMAs", "Trust-building content", "Community growth"],
        color: "#14B8A6",
        text: "var(--accent-teal-text)",
        hoverBorder: "hover:!border-[#14B8A6]",
        hoverFill: "group-hover:!bg-[#0f766e]",
    },
];

export default function SolutionTypes() {
    return (
        <section className="py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: "var(--background)" }}>
            <div className="mx-auto px-4 sm:px-6 md:px-12 xl:px-20 relative z-10">
                <div className="text-center mb-10 md:mb-12">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6"
                        style={{ backgroundColor: "rgba(255, 0, 0, 0.1)", borderColor: "rgba(255, 0, 0, 0.3)" }}
                    >
                        <Factory className="w-4 h-4" style={{ color: "var(--accent-youtube-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-youtube-text)" }}>Tailored Expertise</span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Sector-Specific{" "}
                        <span style={{ color: "var(--accent-youtube-text)" }}>YouTube Strategies</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Scalable ROI through specialized video marketing frameworks for your specific business sector.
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
