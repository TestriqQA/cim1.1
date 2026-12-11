import type { CSSProperties, ReactNode } from "react";
import { ShieldCheck, Wrench, UserPlus, Globe2, Trophy } from "lucide-react";
import { ACCENT_TEXT, ExtLink, SECTION_WRAP, SectionHeader } from "./shared";

type Benefit = { icon: typeof Wrench; title: string; body: ReactNode; who: string; gradient: string; accent: string };

export default function WhyTypeScript() {
    const benefits: Benefit[] = [
        {
            icon: ShieldCheck,
            title: "Fewer bugs reach your customers",
            body: "A type checker flags a missing field or the wrong kind of value while the developer is still writing the code. A mistake caught there costs minutes; the same mistake found by a customer costs support time and trust.",
            who: "Founder and QA lead",
            gradient: "from-blue-500 to-sky-500",
            accent: "var(--color-blue-500, #3b82f6)",
        },
        {
            icon: Wrench,
            title: "Large changes stop being risky",
            body: "Rename a field or change what an API returns, and the compiler lists every place in the codebase that now breaks. A big refactor becomes a checklist to work through, not a release you hope goes well.",
            who: "CTO or technical lead",
            gradient: "from-indigo-500 to-violet-500",
            accent: "var(--color-indigo-500, #6366f1)",
        },
        {
            icon: UserPlus,
            title: "New developers get productive sooner",
            body: "Types describe what every function expects and returns, right inside the editor. Someone new to the project, including your own future hires, can follow the code without reading all of it first.",
            who: "Product manager and CTO",
            gradient: "from-emerald-500 to-teal-500",
            accent: "var(--color-emerald-500, #10b981)",
        },
        {
            icon: Globe2,
            title: "You keep the whole JavaScript ecosystem",
            body: (
                <>
                    The <ExtLink href="https://www.typescriptlang.org/">official TypeScript site</ExtLink> explains that TypeScript code converts to JavaScript, which runs anywhere JavaScript runs, including browsers and Node.js. You keep every library you use today and add checks on top.
                </>
            ),
            who: "Founder or business owner",
            gradient: "from-amber-500 to-orange-500",
            accent: "var(--color-amber-500, #f59e0b)",
        },
    ];

    return (
        <section className="py-16 md:py-20" style={{ backgroundColor: "var(--card-bg)" }}>
            <div className={SECTION_WRAP}>
                <SectionHeader
                    icon={Trophy}
                    badge="Why TypeScript"
                    title="What TypeScript changes"
                    highlight="for your business"
                    intro="TypeScript is JavaScript with syntax for types. Those types let a tool check the code before it ever runs, and a business notices the difference in three places: fewer production bugs, safer changes and quicker onboarding."
                />
                <div className="grid md:grid-cols-2 md:auto-rows-fr gap-8">
                    {benefits.map((b) => {
                        const Icon = b.icon;
                        return (
                            <div
                                key={b.title}
                                className="p-6 md:p-8 rounded-3xl border border-[var(--border-color)] bg-card transition duration-200 ease-out hover:border-[var(--card-accent)] hover:-translate-y-1 motion-reduce:transition-colors motion-reduce:hover:translate-y-0"
                                style={{ "--card-accent": b.accent } as CSSProperties}
                            >
                                <div className="flex items-start gap-4 mb-4">
                                    <div className={`w-14 h-14 flex-shrink-0 rounded-2xl flex items-center justify-center bg-gradient-to-br ${b.gradient}`}>
                                        <Icon className="w-7 h-7 text-white" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>{b.title}</h3>
                                        <p className="text-sm font-semibold mt-1" style={{ color: ACCENT_TEXT }}>Matters most to: {b.who}</p>
                                    </div>
                                </div>
                                <p className="leading-relaxed" style={{ color: "var(--secondary-text)" }}>{b.body}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
