import type { ReactNode } from "react";
import {
    Store,
    Home,
    Utensils,
    Shirt,
    Heart,
    GraduationCap,
    Factory,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Colour cards: each industry keeps its old colour. `color` is decorative only (top line, tint, hover border);
// text uses the theme token (`text`), and the hover icon fill is a darker shade so white stays >= 4.5:1:
// Pinterest red #c8001e 6.0:1, amber #b45309 5.0:1, orange #c2410c 5.2:1, violet #7e22ce 7.0:1, pink #be185d 6.0:1, sky #0369a1 5.9:1.
// These cards have no feature points, so there is no chip row.
type Solution = {
    icon: LucideIcon;
    key: string;
    title: ReactNode;
    description: string;
    color: string;
    text: string;
    hoverBorder: string;
    hoverFill: string;
};

const solutions: Solution[] = [
    {
        // Store = retail (was ShoppingBag, which means Shopping Ads / shoppable pins in the hero).
        icon: Store,
        key: "ecommerce",
        title: <Link href="/services/web-design-development/ecommerce-development-company" className="hover:underline text-inherit">E-commerce & Retail</Link>,
        description: "Showcase products with shoppable pins and drive direct sales from inspiration to checkout.",
        color: "#E60023",
        text: "var(--accent-pinterest-text)",
        hoverBorder: "hover:!border-[#E60023]",
        hoverFill: "group-hover:!bg-[#c8001e]",
    },
    {
        icon: Home,
        key: "home",
        title: <Link href="/services/web-design-development/real-estate-platforms" className="hover:underline text-inherit">Home & Decor</Link>,
        description: "Connect with users designing their dream spaces through room visualization and style boards.",
        color: "#F7DC6F",
        text: "var(--accent-amber-text)",
        hoverBorder: "hover:!border-[#F7DC6F]",
        hoverFill: "group-hover:!bg-[#b45309]",
    },
    {
        icon: Utensils,
        key: "food",
        title: "Food & Recipes",
        description: "Inspire home cooks with recipe pins that drive recipe saves and ingredient purchases.",
        color: "#FF6B6B",
        text: "var(--accent-orange-text)",
        hoverBorder: "hover:!border-[#FF6B6B]",
        hoverFill: "group-hover:!bg-[#c2410c]",
    },
    {
        icon: Shirt,
        key: "fashion",
        title: <Link href="/services/web-design-development/branding-services" className="hover:underline text-inherit">Fashion & Beauty</Link>,
        description: "Showcase seasonal trends and beauty looks with shoppable outfit and product pins.",
        color: "#9B59B6",
        text: "var(--accent-violet-text)",
        hoverBorder: "hover:!border-[#9B59B6]",
        hoverFill: "group-hover:!bg-[#7e22ce]",
    },
    {
        icon: Heart,
        key: "wedding",
        title: "Weddings & Events",
        description: "Reach engaged couples planning their special day with venue, decor, and vendor inspiration.",
        color: "#E91E63",
        text: "var(--accent-pink-text)",
        hoverBorder: "hover:!border-[#E91E63]",
        hoverFill: "group-hover:!bg-[#be185d]",
    },
    {
        icon: GraduationCap,
        key: "education",
        title: "Education & DIY",
        description: "Tutorial pins and how-to content that positions your brand as a trusted resource.",
        color: "#3498DB",
        text: "var(--accent-sky-text)",
        hoverBorder: "hover:!border-[#3498DB]",
        hoverFill: "group-hover:!bg-[#0369a1]",
    },
];

export default function SolutionTypes() {
    return (
        <section className="py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: "var(--background)" }}>
            <div className="mx-auto px-4 sm:px-6 md:px-12 xl:px-20 relative z-10">
                <div className="text-center mb-10 md:mb-12">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6"
                        style={{ backgroundColor: "rgba(230, 0, 35, 0.1)", borderColor: "rgba(230, 0, 35, 0.3)" }}
                    >
                        <Factory className="w-4 h-4" style={{ color: "var(--accent-pinterest-text)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--accent-pinterest-text)" }}>Industry Solutions</span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Industry <span style={{ color: "var(--accent-pinterest-text)" }}>Solutions</span>
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Pinterest marketing strategies tailored to your industry&apos;s unique audience and buying journey.
                    </p>
                </div>

                <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                    {solutions.map(({ icon: Icon, key, title, description, color, text, hoverBorder, hoverFill }) => (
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
                            </article>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
