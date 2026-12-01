import type { ReactNode } from "react";
import {
    Store,
    Building2,
    GraduationCap,
    Briefcase,
    Home,
    HeartPulse,
    Factory,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Colour cards: each industry keeps its colour. `color` is decorative only (top line, tints, hover border);
// text uses the theme token (`text`), and the hover icon fill is a darker shade so white stays >= 4.5:1:
// sky #0369a1 5.9:1, violet #7e22ce 7.0:1, orange #c2410c 5.2:1, green #047857 5.5:1, red #b91c1c 6.5:1, indigo #4338ca 7.4:1.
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
        title: <Link href="/services/web-design-development/ecommerce-development-company" className="hover:underline text-inherit">E-commerce Brands</Link>,
        description: <>Dynamic Catalog Ads + <Link href="/services/web-design-development/shopify-development-services" className="text-[var(--accent-facebook-text)] hover:underline underline underline-offset-2">Shopify</Link> Integration. Scale your online store with Facebook ads management for ecommerce.</>,
        features: ["Strong ROAS Growth", "Product catalog sync", "Dynamic retargeting", "Conversion tracking"],
        color: "#0EA5E9",
        text: "var(--accent-sky-text)",
        hoverBorder: "hover:!border-[#0EA5E9]",
        hoverFill: "group-hover:!bg-[#0369a1]",
    },
    {
        icon: Building2,
        key: "b2b",
        title: "B2B Companies",
        description: "Whitepaper Lead Gen + Professional Targeting. Generate qualified leads for B2B services with precision targeting.",
        // was "$12 Average CPL" (unverified number)
        features: ["Low Cost per Lead", "Lead gen forms", "LinkedIn mirror targeting", "CRM integration"],
        color: "#A855F7",
        text: "var(--accent-violet-text)",
        hoverBorder: "hover:!border-[#A855F7]",
        hoverFill: "group-hover:!bg-[#7e22ce]",
    },
    {
        icon: Home,
        key: "real-estate",
        title: <Link href="/services/web-design-development/real-estate-platforms" className="hover:underline text-inherit">Real Estate</Link>,
        description: "Real estate Facebook advertising services. Showcase properties to qualified buyers via map-based targeting and virtual tour ads.",
        // was "90% Lead Quality Rate" (unverified number)
        features: ["High Lead Quality", "Location targeting", "Property listings", "Virtual tour ads"],
        color: "#F97316",
        text: "var(--accent-orange-text)",
        hoverBorder: "hover:!border-[#F97316]",
        hoverFill: "group-hover:!bg-[#c2410c]",
    },
    {
        icon: GraduationCap,
        key: "education",
        title: <Link href="/services/web-design-development/edtech-lms" className="hover:underline text-inherit">Education & Courses</Link>,
        description: "Course Enrollment + Webinar Funnels. Enroll students with targeted campaigns promoting online courses and educational content.",
        // was "300% Scaling Results" (unverified number)
        features: ["Proven Scaling Results", "Course promotion", "Webinar registration", "Student targeting"],
        color: "#10B981",
        text: "var(--accent-green-text)",
        hoverBorder: "hover:!border-[#10B981]",
        hoverFill: "group-hover:!bg-[#047857]",
    },
    {
        // HeartPulse = healthcare (was Sparkles).
        icon: HeartPulse,
        key: "healthcare",
        title: <Link href="/services/web-design-development/healthcare-portals" className="hover:underline text-inherit">Healthcare Services</Link>,
        // "HIPPA" typo fixed to HIPAA.
        description: "Facebook marketing for healthcare services. HIPAA compliant strategies to build trust and increase patient registrations.",
        features: ["HIPAA Compliant Ads", "Patient outreach", "Appointment setup", "Medical authority"],
        color: "#EF4444",
        text: "var(--accent-red-text)",
        hoverBorder: "hover:!border-[#EF4444]",
        hoverFill: "group-hover:!bg-[#b91c1c]",
    },
    {
        icon: Briefcase,
        key: "professional",
        title: <Link href="/services/web-design-development/business-corporate" className="hover:underline text-inherit">Professional Services</Link>,
        description: "Facebook advertising for professional services. Build authority and generate leads for consulting, legal, and financial services.",
        features: ["Trust-First Ad Creative", "Authority building", "Appointment booking", "Client testimonials"],
        color: "#6366F1",
        text: "var(--accent-indigo-text)",
        hoverBorder: "hover:!border-[#6366F1]",
        hoverFill: "group-hover:!bg-[#4338ca]",
    },
];

export default function SolutionTypes() {
    return (
        <section className="py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: "var(--background)" }}>
            <div className="mx-auto px-4 sm:px-6 md:px-12 xl:px-20 relative z-10">
                <div className="text-center mb-10 md:mb-12">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6"
                        style={{ backgroundColor: "rgba(24, 119, 242, 0.1)", borderColor: "rgba(24, 119, 242, 0.3)" }}
                    >
                        <Factory className="w-4 h-4" style={{ color: "var(--accent-facebook-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-facebook-text)" }}>Industry Solutions</span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Facebook Ads by{" "}
                        <span style={{ color: "var(--accent-facebook-text)" }}>Industry</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Tailored Facebook advertising strategies for every business type and industry vertical.
                    </p>
                </div>

                <ul className="grid md:grid-cols-2 lg:grid-cols-3 md:auto-rows-fr gap-4 md:gap-6">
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
