import { ShieldCheck, Ban, Filter, GitPullRequest, TestTubes, Package, Cpu } from "lucide-react";
import { ACCENT_TEXT, SECTION_WRAP, SectionHeader } from "./shared";

const STANDARDS = [
    { icon: ShieldCheck, title: "Strict mode as the target", body: "New code is written with the strict compiler options on. Existing code reaches the same level in stages, so nothing is switched on in one risky jump." },
    { icon: Ban, title: "No silent escape hatches", body: "The any type turns checking off, so it is used only with a written reason. Unknown data is narrowed with checks instead of being cast to the type we hope it is." },
    { icon: Filter, title: "Validation where data enters", body: "API responses, form input and environment settings are checked against a schema at runtime, and the TypeScript types come from that same schema." },
    { icon: GitPullRequest, title: "Type-check on every pull request", body: "The compiler runs in CI with no output, purely to check types. A pull request with a type error cannot be merged, whoever wrote it." },
    { icon: TestTubes, title: "Tests for behaviour", body: "Types confirm the shape of data, and tests confirm the logic. Unit tests and end-to-end tests run on every change alongside the type-check." },
    { icon: Package, title: "Typed, checked dependencies", body: "We prefer libraries that ship their own types or have maintained type packages, and check dependencies for known issues before each release." },
];

export default function TypeSafetyStandards() {
    return (
        <section className="py-16 md:py-20" style={{ backgroundColor: "var(--card-bg)" }}>
            <div className={SECTION_WRAP}>
                <SectionHeader
                    icon={Cpu}
                    badge="For CTOs and QA leads"
                    title="Type safety standards we hold"
                    highlight="every codebase to"
                    intro="Cinute InfoMedia treats type safety as checks that run automatically on every change, not as a style preference that depends on who reviews the code."
                />
                <div className="grid md:grid-cols-2 lg:grid-cols-3 md:auto-rows-fr gap-8">
                    {STANDARDS.map((s) => {
                        const Icon = s.icon;
                        return (
                            <div key={s.title} className="p-6 md:p-8 rounded-3xl border" style={{ backgroundColor: "var(--background)", borderColor: "var(--border-color)" }}>
                                <div className="flex items-center gap-3 mb-3">
                                    <Icon className="w-6 h-6 flex-shrink-0" style={{ color: ACCENT_TEXT }} aria-hidden="true" />
                                    <h3 className="text-lg font-bold" style={{ color: "var(--foreground)" }}>{s.title}</h3>
                                </div>
                                <p className="leading-relaxed" style={{ color: "var(--secondary-text)" }}>{s.body}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
