import type { ReactNode } from "react";
import {
    Building2,
    Cpu,
    Stethoscope,
    Briefcase,
    Landmark,
    Factory,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Colour cards. The old cards were three shades of LinkedIn blue with no text tokens, so each industry now
// gets its own colour by meaning: tech = sky, professional services = indigo, healthcare = red,
// finance = green, recruiting & HR = violet. `color` is decorative only (top line, tints, hover border);
// text uses the theme token (`text`), and the hover icon fill is a darker shade so white stays >= 4.5:1:
// sky #0369a1 5.9:1, indigo #4338ca 7.9:1, red #b91c1c 6.5:1, green #047857 5.5:1, violet #7e22ce 7.0:1.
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
        icon: Cpu,
        key: "saas",
        title: <Link href="/services/web-design-development/saas-development-services" className="hover:underline text-inherit">Technology & SaaS</Link>,
        description: "LinkedIn ads management for SaaS tailored to reach CTOs and IT decision-makers.",
        features: ["IT decision-maker targeting", "Product demo campaigns", "Webinar promotion", "Case study distribution"],
        color: "#0EA5E9",
        text: "var(--accent-sky-text)",
        hoverBorder: "hover:!border-[#0EA5E9]",
        hoverFill: "group-hover:!bg-[#0369a1]",
    },
    {
        icon: Building2,
        key: "professional",
        title: "Professional Services",
        description: "Targeted LinkedIn lead generation services for consulting, legal, and accounting firms.",
        features: ["Thought leadership", "Service awareness", "Partner recruitment", "Industry networking"],
        color: "#6366F1",
        text: "var(--accent-indigo-text)",
        hoverBorder: "hover:!border-[#6366F1]",
        hoverFill: "group-hover:!bg-[#4338ca]",
    },
    {
        icon: Stethoscope,
        key: "healthcare",
        title: <Link href="/services/web-design-development/healthcare-portals" className="hover:underline text-inherit">Healthcare & Pharma</Link>,
        description: "Compliance-focused messaging for medical professionals and hospital administrators.",
        features: ["HCP targeting", "Medical conference promo", "Research distribution", "Compliance-friendly ads"],
        color: "#EF4444",
        text: "var(--accent-red-text)",
        hoverBorder: "hover:!border-[#EF4444]",
        hoverFill: "group-hover:!bg-[#b91c1c]",
    },
    {
        icon: Landmark,
        key: "finance",
        title: <Link href="/services/web-design-development/fintech-solutions" className="hover:underline text-inherit">Financial Services</Link>,
        description: "LinkedIn marketing for financial services designed to build high-level trust and authority.",
        features: ["Wealth advisors", "Corporate finance", "Investment products", "Fintech solutions"],
        color: "#10B981",
        text: "var(--accent-green-text)",
        hoverBorder: "hover:!border-[#10B981]",
        hoverFill: "group-hover:!bg-[#047857]",
    },
    {
        icon: Briefcase,
        key: "recruiting",
        title: <Link href="/services/web-design-development/blog-design-services" className="hover:underline text-inherit">Recruiting & HR</Link>,
        description: "Dominate LinkedIn recruitment advertising services to attract top global talent.",
        features: ["Employer branding", "Job promotion", "Talent acquisition", "Company culture"],
        color: "#A855F7",
        text: "var(--accent-violet-text)",
        hoverBorder: "hover:!border-[#A855F7]",
        hoverFill: "group-hover:!bg-[#7e22ce]",
    },
];

export default function SolutionTypes() {
    return (
        <section className="py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: "var(--background)" }}>
            <div className="mx-auto px-4 sm:px-6 md:px-12 xl:px-20 relative z-10">
                <div className="text-center mb-10 md:mb-12">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6"
                        style={{ backgroundColor: "rgba(10, 102, 194, 0.1)", borderColor: "rgba(10, 102, 194, 0.3)" }}
                    >
                        <Factory className="w-4 h-4" style={{ color: "var(--accent-linkedin-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-linkedin-text)" }}>Industry Solutions</span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        LinkedIn for{" "}
                        <span style={{ color: "var(--accent-linkedin-text)" }}>Your Industry</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Customized B2B marketing strategies tailored for high-growth sectors.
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
