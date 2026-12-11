import type { CSSProperties, ReactNode } from "react";
import { Atom, Server, Wallet, ClipboardList, Newspaper, Hammer, Target } from "lucide-react";
import { ACCENT_TEXT, InLink, SECTION_WRAP, SectionHeader } from "./shared";

type UseCase = { icon: typeof Atom; industry: string; title: string; body: ReactNode; gradient: string; accent: string };

export default function UseCases() {
    const cases: UseCase[] = [
        {
            icon: Atom,
            industry: "SaaS",
            title: "React and Next.js front ends",
            body: <>Typed props and typed API responses, so a screen cannot ask for data the server never sends. See our <InLink href="/services/web-design-development/react-development-services">React</InLink> and <InLink href="/services/web-design-development/nextjs-development-services">Next.js development services</InLink>.</>,
            gradient: "from-sky-500 to-blue-500",
            accent: "var(--color-sky-500, #0ea5e9)",
        },
        {
            icon: Server,
            industry: "B2B platforms",
            title: "Node.js APIs and back ends",
            body: <>Request and response shapes defined once and shared with the front end, so both sides agree. Built as part of our <InLink href="/services/web-design-development/nodejs-backend">Node.js back-end work</InLink>.</>,
            gradient: "from-emerald-500 to-green-500",
            accent: "var(--color-emerald-500, #10b981)",
        },
        {
            icon: Wallet,
            industry: "Fintech",
            title: "Payment and money logic",
            body: <>Separate types for amounts, currencies and payment states, so a currency mix-up or a skipped status will not compile. Part of our <InLink href="/services/web-design-development/fintech-solutions">fintech development</InLink>.</>,
            gradient: "from-amber-500 to-orange-500",
            accent: "var(--color-amber-500, #f59e0b)",
        },
        {
            icon: ClipboardList,
            industry: "Healthcare",
            title: "Long, form-heavy workflows",
            body: <>Forms with dozens of optional fields, where types make a missing or misnamed field visible before release. Common in <InLink href="/services/web-design-development/healthcare-portals">healthcare portals</InLink>.</>,
            gradient: "from-rose-500 to-pink-500",
            accent: "var(--color-rose-500, #f43f5e)",
        },
        {
            icon: Newspaper,
            industry: "Media and marketing",
            title: "Headless CMS websites",
            body: <>Content models from a <InLink href="/services/web-design-development/headless-traditional-cms">headless CMS</InLink> typed in code, so a renamed field breaks the build instead of the live page.</>,
            gradient: "from-violet-500 to-indigo-500",
            accent: "var(--color-violet-500, #8b5cf6)",
        },
        {
            icon: Hammer,
            industry: "Any industry",
            title: "Rescuing legacy JavaScript",
            body: "An older JavaScript app that the team is afraid to touch, moved to TypeScript one file at a time while it stays in use.",
            gradient: "from-blue-600 to-indigo-600",
            accent: "var(--color-blue-600, #2563eb)",
        },
    ];

    return (
        <section className="py-16 md:py-20" style={{ backgroundColor: "var(--card-bg)" }}>
            <div className={SECTION_WRAP}>
                <SectionHeader
                    icon={Target}
                    badge="Where it pays off"
                    title="Where TypeScript"
                    highlight="pays off most"
                    intro="Cinute InfoMedia uses TypeScript wherever code is shared by a team, connected to other systems, or responsible for data that has to be right the first time."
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
