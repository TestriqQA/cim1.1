import type { CSSProperties, ReactNode } from "react";
import { Puzzle, Users, Smartphone, ShieldCheck, Trophy } from "lucide-react";
import { ACCENT_TEXT, ExtLink, InLink, SectionHeader } from "./shared";

type Reason = { icon: typeof Puzzle; title: string; body: ReactNode; who: string; gradient: string; accent: string };

export default function WhyReact() {
    const reasons: Reason[] = [
        {
            icon: Puzzle,
            title: "Change one part without breaking the rest",
            body: "A React interface is built from self-contained components. A pricing table or a booking form is built once and reused, so one fix reaches every screen that uses it, and each release stays small.",
            who: "Product manager",
            gradient: "from-sky-500 to-cyan-500",
            accent: "var(--color-sky-500, #0ea5e9)",
        },
        {
            icon: Users,
            title: "Easier to staff, now and later",
            body: "React is one of the most widely used front-end libraries, so the next developer you hire will probably know it already. That lowers the risk of depending on a single agency, including us.",
            who: "Founder or business owner",
            gradient: "from-emerald-500 to-teal-500",
            accent: "var(--color-emerald-500, #10b981)",
        },
        {
            icon: Smartphone,
            title: "Web today, mobile when you need it",
            body: (
                <>
                    React calls itself the library for web and native user interfaces. With React Native, the same concepts and some shared logic carry over to iOS and Android, which matters if{" "}
                    <InLink href="/services/mobile-app-development">a mobile app</InLink> is on your roadmap.
                </>
            ),
            who: "Founder and CTO",
            gradient: "from-violet-500 to-indigo-500",
            accent: "var(--color-violet-500, #8b5cf6)",
        },
        {
            icon: ShieldCheck,
            title: "Typed, testable code from day one",
            body: (
                <>
                    According to the <ExtLink href="https://react.dev/learn/typescript">React documentation on TypeScript</ExtLink>, TypeScript works with React out of the box. Types catch mismatched data before users see it, and small components are easier to test.
                </>
            ),
            who: "CTO or technical lead",
            gradient: "from-orange-500 to-amber-500",
            accent: "var(--color-orange-500, #f97316)",
        },
    ];

    return (
        <section className="py-16 md:py-20" style={{ backgroundColor: "var(--card-bg)" }}>
            <div className="w-full max-w-[1536px] mx-auto px-6 md:px-10 xl:px-12">
                <SectionHeader
                    icon={Trophy}
                    badge="Why React"
                    title="Why businesses hire a"
                    highlight="React development company"
                    intro="Businesses choose React because it makes a complex interface easier to build, change and staff for years. React lets you build user interfaces out of individual pieces called components, and that one idea drives the benefits below."
                />

                <div className="grid md:grid-cols-2 md:auto-rows-fr gap-8">
                    {reasons.map((r) => {
                        const Icon = r.icon;
                        return (
                            <div
                                key={r.title}
                                className="p-6 md:p-8 rounded-3xl border border-[var(--border-color)] bg-card transition duration-200 ease-out hover:border-[var(--card-accent)] hover:-translate-y-1 motion-reduce:transition-colors motion-reduce:hover:translate-y-0"
                                style={{ "--card-accent": r.accent } as CSSProperties}
                            >
                                <div className="flex items-start gap-4 mb-4">
                                    <div className={`w-14 h-14 flex-shrink-0 rounded-2xl flex items-center justify-center bg-gradient-to-br ${r.gradient}`}>
                                        <Icon className="w-7 h-7 text-white" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>{r.title}</h3>
                                        <p className="text-sm font-semibold mt-1" style={{ color: ACCENT_TEXT }}>Matters most to: {r.who}</p>
                                    </div>
                                </div>
                                <p className="leading-relaxed" style={{ color: "var(--secondary-text)" }}>{r.body}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
