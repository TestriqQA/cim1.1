import type { CSSProperties, ReactNode } from "react";
import { LayoutDashboard, Ticket, HeartPulse, GraduationCap, Landmark, Boxes, AppWindow } from "lucide-react";
import { ACCENT_TEXT, InLink, SectionHeader } from "./shared";

type UseCase = { icon: typeof Ticket; industry: string; title: string; body: ReactNode; gradient: string; accent: string };

export default function UseCases() {
    const cases: UseCase[] = [
        {
            icon: LayoutDashboard,
            industry: "SaaS",
            title: "Product dashboards",
            body: <>Usage charts, team settings, roles and billing pages for subscription products. See our <InLink href="/services/web-design-development/saas-development-services">SaaS development services</InLink>.</>,
            gradient: "from-sky-500 to-cyan-500",
            accent: "var(--color-sky-500, #0ea5e9)",
        },
        {
            icon: Ticket,
            industry: "Events and sports",
            title: "Registration and booking flows",
            body: <>Multi-step sign-ups with live availability and deadlines, like the <InLink href="/portfolio/youtoocanrun-race-platforms">race registration platform we built for YouTooCanRun</InLink>.</>,
            gradient: "from-emerald-500 to-teal-500",
            accent: "var(--color-emerald-500, #10b981)",
        },
        {
            icon: HeartPulse,
            industry: "Healthcare",
            title: "Patient and member portals",
            body: <>Signed-in areas for appointments, documents and messages, built as part of our <InLink href="/services/web-design-development/healthcare-portals">healthcare portal work</InLink>.</>,
            gradient: "from-rose-500 to-pink-500",
            accent: "var(--color-rose-500, #f43f5e)",
        },
        {
            icon: GraduationCap,
            industry: "EdTech",
            title: "Learning platforms",
            body: <>Course players, progress tracking and instructor dashboards for <InLink href="/services/web-design-development/edtech-lms">EdTech and LMS products</InLink>.</>,
            gradient: "from-violet-500 to-indigo-500",
            accent: "var(--color-violet-500, #8b5cf6)",
        },
        {
            icon: Landmark,
            industry: "Fintech",
            title: "Finance dashboards",
            body: <>Transaction views, reports and approval flows with role-based access for <InLink href="/services/web-design-development/fintech-solutions">fintech products</InLink>.</>,
            gradient: "from-amber-500 to-orange-500",
            accent: "var(--color-amber-500, #f59e0b)",
        },
        {
            icon: Boxes,
            industry: "E-commerce and B2B",
            title: "Admin and back-office tools",
            body: "Order management, catalogue editing and internal reports that operations teams use all day, where speed of data entry matters more than search rankings.",
            gradient: "from-blue-500 to-indigo-500",
            accent: "var(--color-blue-500, #3b82f6)",
        },
    ];

    return (
        <section className="py-16 md:py-20" style={{ backgroundColor: "var(--card-bg)" }}>
            <div className="w-full max-w-[1536px] mx-auto px-6 md:px-10 xl:px-12">
                <SectionHeader
                    icon={AppWindow}
                    badge="What we build"
                    title="What we build with"
                    highlight="React"
                    intro="Cinute InfoMedia builds React interfaces for products where people sign in, enter data and act on it. These are the kinds of screens where React's components pay off most."
                />
                <div className="grid md:grid-cols-2 lg:grid-cols-3 md:auto-rows-fr gap-8">
                    {cases.map((c) => {
                        const Icon = c.icon;
                        return (
                            <div
                                key={c.title}
                                className="p-6 md:p-8 rounded-3xl border border-[var(--border-color)] bg-card transition duration-200 ease-out hover:border-[var(--card-accent)] hover:-translate-y-1 motion-reduce:transition-colors motion-reduce:hover:translate-y-0"
                                style={{ "--card-accent": c.accent } as CSSProperties}
                            >
                                <div className={`w-14 h-14 mb-5 rounded-2xl flex items-center justify-center bg-gradient-to-br ${c.gradient}`}>
                                    <Icon className="w-7 h-7 text-white" aria-hidden="true" />
                                </div>
                                <p className="text-sm font-semibold mb-1" style={{ color: ACCENT_TEXT }}>{c.industry}</p>
                                <h3 className="text-xl font-bold mb-3" style={{ color: "var(--foreground)" }}>{c.title}</h3>
                                <p className="leading-relaxed" style={{ color: "var(--secondary-text)" }}>{c.body}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
