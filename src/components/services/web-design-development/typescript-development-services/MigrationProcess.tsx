import { ScanSearch, Settings2, FileCode2, ShieldCheck, Gauge, BookOpenCheck, CheckCircle, Route } from "lucide-react";
import { ACCENT_TEXT, TS_GRADIENT, SectionHeader } from "./shared";

const STEPS = [
    {
        icon: ScanSearch,
        title: "Codebase audit",
        what: "We look at the size of the codebase, its tests and its riskiest modules, then agree how strict the finished code should be.",
        get: ["An audit summary", "A step-by-step migration plan", "An estimate for each stage"],
        you: "Give us read access to the repository.",
    },
    {
        icon: Settings2,
        title: "TypeScript alongside JavaScript",
        what: "The compiler is set up with allowJs, so .js and .ts files build together and nothing has to change on day one. A type-check job is added to CI.",
        get: ["A working mixed build", "A CI job that runs the type-check", "No visible change for users"],
        you: "Approve the change to the build pipeline.",
    },
    {
        icon: FileCode2,
        title: "Convert one file at a time",
        what: "Small, self-contained modules such as utilities and API clients go first, then shared components and pages. Libraries get their published type definitions.",
        get: ["A running list of converted files", "Progress shown every two-week sprint", "Features keep shipping"],
        you: "Keep planning features as usual; we coordinate merges.",
    },
    {
        icon: ShieldCheck,
        title: "Typed and validated boundaries",
        what: "Everything that enters the app, such as API responses, form input and settings, is validated at runtime and typed in code from the same definition.",
        get: ["Validation at every entry point", "Types shared by front end and back end", "Clear error messages for bad data"],
        you: "Confirm the business rules each validation should enforce.",
    },
    {
        icon: Gauge,
        title: "Tighten the checks",
        what: "Stricter compiler options are switched on in stages, ending with strict mode, and each newly reported problem is fixed rather than silenced.",
        get: ["Strict mode switched on", "A short list of approved exceptions", "A cleaner, more predictable codebase"],
        you: "Review the exceptions list.",
    },
    {
        icon: BookOpenCheck,
        title: "Handover and conventions",
        what: "We document the conventions, keep the CI gate that blocks type errors, and walk your team through the finished setup.",
        get: ["A conventions guide", "A CI gate that stops type errors", "A walkthrough for your developers"],
        you: "Your team, or ours, maintains the code from here.",
    },
];

export default function MigrationProcess() {
    return (
        <section id="process" className="py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: "var(--background)" }}>
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <SectionHeader
                    icon={Route}
                    badge="Our process"
                    title="Our JavaScript to TypeScript"
                    highlight="migration process"
                    intro="Cinute InfoMedia moves a JavaScript codebase to TypeScript in stages, so feature work never has to stop. New TypeScript projects start with the same setup and skip the conversion steps."
                />

                <div className="relative">
                    <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2" style={{ background: "#3178C6", opacity: 0.5 }} />
                    <ol className="lg:space-y-16">
                        {STEPS.map((step, idx) => {
                            const Icon = step.icon;
                            const isEven = idx % 2 === 0;
                            const number = String(idx + 1).padStart(2, "0");
                            return (
                                <li key={step.title} className={`group relative flex flex-col items-center ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                                    <div className="w-full lg:w-5/12">
                                        <div
                                            className="p-6 md:p-8 rounded-3xl border transition-all duration-300 group-hover:shadow-xl group-hover:border-[#3178C6]/50 group-hover:-translate-y-2 motion-reduce:group-hover:translate-y-0"
                                            style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--border-color)" }}
                                        >
                                            <div className="flex items-center gap-4 mb-4">
                                                <div className="w-12 h-12 flex-shrink-0 rounded-xl flex items-center justify-center text-white" style={{ background: TS_GRADIENT }}>
                                                    <Icon className="w-6 h-6" aria-hidden="true" />
                                                </div>
                                                <h3 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>
                                                    <span className="lg:hidden">{number}. </span>{step.title}
                                                </h3>
                                            </div>
                                            <p className="mb-4" style={{ color: "var(--secondary-text)" }}>{step.what}</p>
                                            <p className="text-sm font-semibold mb-2" style={{ color: "var(--foreground)" }}>You get</p>
                                            <ul className="space-y-2 mb-4">
                                                {step.get.map((g) => (
                                                    <li key={g} className="flex items-center gap-2 text-sm" style={{ color: "var(--secondary-text)" }}>
                                                        <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: ACCENT_TEXT }} aria-hidden="true" />
                                                        <span>{g}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                            <p className="text-sm" style={{ color: "var(--secondary-text)" }}>
                                                <span className="font-semibold" style={{ color: "var(--foreground)" }}>Your part: </span>
                                                {step.you}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="absolute left-1/2 -translate-x-1/2 hidden lg:flex items-center justify-center z-10">
                                        <div className="w-12 h-12 rounded-full border-4 border-muted bg-background flex items-center justify-center transition-all duration-300 group-hover:border-[#3178C6] group-hover:scale-125">
                                            <div className="w-3 h-3 rounded-full bg-muted-foreground transition-colors duration-300 group-hover:bg-[#3178C6]" />
                                        </div>
                                    </div>

                                    <div className={`w-full lg:w-5/12 hidden lg:flex items-center ${isEven ? "justify-start pl-50" : "justify-end pr-50"}`}>
                                        <div aria-hidden="true" className="text-[120px] font-bold leading-none opacity-50 transition-transform duration-300 group-hover:scale-110" style={{ color: "var(--foreground)" }}>
                                            {number}
                                        </div>
                                    </div>

                                    {idx < STEPS.length - 1 && <div className="lg:hidden h-8 w-0.5 bg-gradient-to-b from-[#3178C6] to-transparent opacity-30 my-2" />}
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </div>
        </section>
    );
}
