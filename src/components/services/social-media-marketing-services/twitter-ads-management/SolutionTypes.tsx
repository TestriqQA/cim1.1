import type { ReactNode } from "react";
import {
    Coins,
    FileText,
    Laptop,
    ShoppingCart,
    Building2,
    Factory,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

// Colour cards (as on the approved Facebook page). Each card keeps its existing colour; `color` is decorative
// only (top line, tints, hover border), text uses the theme token (`text`), and the hover icon fill is a darker
// shade so white stays >= 4.5:1: orange #c2410c 5.2:1, green #047857 5.5:1, sky #0369a1 5.9:1,
// gold #a16207 4.9:1, red #b91c1c 6.5:1. These cards have no point lists, so there are no chips.
// Icons: E-commerce = ShoppingCart (was Megaphone, which is "Promoted Ads" / ads management on this page);
// Real Estate & Professionals = Building2 (was Award, now "Proven Leadership" in Why Choose Us).
type Solution = {
    icon: LucideIcon;
    key: string;
    title: ReactNode;
    description: ReactNode;
    color: string;
    text: string;
    hoverBorder: string;
    hoverFill: string;
};

const solutions: Solution[] = [
    {
        icon: Coins,
        key: "crypto",
        title: <Link href="/services/web-design-development/fintech-solutions" className="hover:underline text-inherit">Web3, Crypto & Fintech</Link>,
        description: "X is the heartbeat of the decentralized world. We build hype, manage communities, and drive token adoption through X premium marketing.",
        color: "#F7931A",
        text: "var(--accent-orange-text)",
        hoverBorder: "hover:!border-[#F7931A]",
        hoverFill: "group-hover:!bg-[#c2410c]",
    },
    {
        icon: Laptop,
        key: "saas",
        title: <Link href="/services/web-design-development/saas-development-services" className="hover:underline text-inherit">Tech & SaaS Startups</Link>,
        description: "A trusted X agency for tech startups, we help generate B2B leads through strategic threads and targeted X Campaign Manager tactics.",
        color: "#00E676",
        text: "var(--accent-green-text)",
        hoverBorder: "hover:!border-[#00E676]",
        hoverFill: "group-hover:!bg-[#047857]",
    },
    {
        icon: ShoppingCart,
        key: "ecommerce",
        title: <Link href="/services/web-design-development/ecommerce-development-company" className="hover:underline text-inherit">E-commerce & Retail</Link>,
        description: "Drive instant sales with Twitter ads management for ecommerce brands, leveraging audience targeting segments to find ready shoppers.",
        color: "#1D9BF0",
        text: "var(--accent-sky-text)",
        hoverBorder: "hover:!border-[#1D9BF0]",
        hoverFill: "group-hover:!bg-[#0369a1]",
    },
    {
        icon: Building2,
        key: "realestate",
        title: <Link href="/services/web-design-development/real-estate-platforms" className="hover:underline text-inherit">Real Estate & Professionals</Link>,
        description: "Build local authority and generate high-value inquiries through geo-targeted campaigns and X search keyword ads.",
        color: "#FFD700",
        text: "var(--accent-amber-text)",
        hoverBorder: "hover:!border-[#FFD700]",
        hoverFill: "group-hover:!bg-[#a16207]",
    },
    {
        icon: FileText,
        key: "news",
        title: "News, Media & Entertainment",
        description: "Capitalize on real-time events. We help media outlets dominate trending topics and drive massive traffic to external sites.",
        color: "#E53935",
        text: "var(--accent-red-text)",
        hoverBorder: "hover:!border-[#E53935]",
        hoverFill: "group-hover:!bg-[#b91c1c]",
    },
];

export default function SolutionTypes() {
    return (
        <section className="py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: "var(--background)" }}>
            <div className="mx-auto px-4 sm:px-6 md:px-12 xl:px-20 relative z-10">
                <div className="text-center mb-10 md:mb-12">
                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6"
                        style={{
                            backgroundColor: "color-mix(in srgb, var(--foreground) 8%, transparent)",
                            borderColor: "color-mix(in srgb, var(--foreground) 22%, transparent)",
                        }}
                    >
                        <Factory className="w-4 h-4" style={{ color: "var(--foreground)" }} aria-hidden="true" />
                        <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>Solutions Directory</span>
                    </div>
                    <h2 className="text-balance text-3xl md:text-5xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
                        Industries We Transform
                    </h2>
                    <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Tailored X (Twitter) strategies for high-engagement sectors.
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
