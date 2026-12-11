import { ClipboardCheck, ScanEye, SearchCheck } from "lucide-react";
import { ACCENT_TEXT, SECTION_WRAP, SectionHeader } from "./shared";

// No TypeScript case study is published in /portfolio yet, so this section says so plainly
// and gives buyers a way to judge any team instead (master prompt, Proof rule).
const QUESTIONS = [
    "Is strict mode on in their recent projects, and which exceptions exist?",
    "How do they handle data from APIs and forms, since types alone do not validate it?",
    "Can they show a pull request where the type-check stopped a real bug?",
    "How would they move your code over without pausing feature work?",
    "Does the type-check run in CI, or only in developers' editors?",
    "What written conventions will your team receive at the end?",
];

const SIGNS = [
    "Strict compiler options are on, or there is a dated plan to get there",
    "The any type is rare, and each use has a comment saying why",
    "Incoming data is validated against a schema at runtime",
    "Front end and back end import the same type definitions",
    "CI fails the build on a type error",
];

export default function PartnerChecklist() {
    return (
        <section className="py-16 md:py-20" style={{ backgroundColor: "var(--card-bg)" }}>
            <div className={SECTION_WRAP}>
                <SectionHeader
                    icon={SearchCheck}
                    badge="Choosing a partner"
                    title="How to check a"
                    highlight="TypeScript partner's work"
                    intro="Our portfolio does not include a published TypeScript case study yet, so here is how to judge any TypeScript team, including ours, before you sign."
                />
                <div className="grid lg:grid-cols-2 gap-8">
                    <div className="p-6 md:p-8 rounded-3xl border" style={{ backgroundColor: "var(--background)", borderColor: "rgba(49, 120, 198, 0.3)" }}>
                        <div className="flex items-center gap-3 mb-4">
                            <ClipboardCheck className="w-6 h-6" style={{ color: ACCENT_TEXT }} aria-hidden="true" />
                            <h3 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>Questions to ask</h3>
                        </div>
                        <ol className="space-y-3 list-decimal pl-5" style={{ color: "var(--secondary-text)" }}>
                            {QUESTIONS.map((q) => (
                                <li key={q} className="leading-relaxed">{q}</li>
                            ))}
                        </ol>
                    </div>
                    <div className="p-6 md:p-8 rounded-3xl border" style={{ backgroundColor: "var(--background)", borderColor: "var(--border-color)" }}>
                        <div className="flex items-center gap-3 mb-4">
                            <ScanEye className="w-6 h-6" style={{ color: ACCENT_TEXT }} aria-hidden="true" />
                            <h3 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>Signs of a healthy TypeScript codebase</h3>
                        </div>
                        <ul className="space-y-3 list-disc pl-5" style={{ color: "var(--secondary-text)" }}>
                            {SIGNS.map((s) => (
                                <li key={s} className="leading-relaxed">{s}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
