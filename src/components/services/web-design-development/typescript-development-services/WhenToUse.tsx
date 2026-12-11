import { Check, Scale, Info } from "lucide-react";
import { ACCENT_TEXT, CtaButtons, ExtLink, SECTION_WRAP, SectionHeader } from "./shared";

const ROWS: Array<[string, string, string]> = [
    ["When mistakes are found", "When the code runs, often by a user", "In the editor and in CI, before release"],
    ["Changing a large codebase", "Search by hand and hope nothing was missed", "The compiler lists every affected place"],
    ["Learning unfamiliar code", "Read the code to work out data shapes", "Data shapes are visible in the editor"],
    ["Build step", "None needed", "A compile or type-strip step, plus a type-check in CI"],
    ["A one-week prototype", "Quickest to start", "A little slower at first, as types are written"],
];

export default function WhenToUse() {
    return (
        <section className="py-16 md:py-20" style={{ backgroundColor: "var(--background)" }}>
            <div className={SECTION_WRAP}>
                <SectionHeader
                    icon={Scale}
                    badge="TypeScript or JavaScript?"
                    title="TypeScript or plain JavaScript:"
                    highlight="how to decide"
                    intro="Use TypeScript when more than one developer maintains the code, when it will live for more than a few months, or when mistakes are expensive, as with payments or health data. Plain JavaScript is still fine for small scripts, throwaway prototypes and single widgets."
                />

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    {[
                        {
                            title: "TypeScript is worth it when",
                            items: [
                                "Several developers work on the same codebase",
                                "The product will be extended for years, not weeks",
                                "A bug would touch money, health data or contracts",
                                "Front end and back end must agree on the same data",
                            ],
                        },
                        {
                            title: "Plain JavaScript is enough when",
                            items: [
                                "One person writes a short script or automation",
                                "You are testing an idea and will throw the code away",
                                "You need one small interactive widget on a page",
                                "Nobody will maintain the code after launch",
                            ],
                        },
                    ].map((col) => (
                        <div key={col.title} className="p-6 md:p-8 rounded-3xl border" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--border-color)" }}>
                            <h3 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>{col.title}</h3>
                            <ul className="space-y-3">
                                {col.items.map((item) => (
                                    <li key={item} className="flex items-start gap-3" style={{ color: "var(--secondary-text)" }}>
                                        <Check className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: ACCENT_TEXT }} aria-hidden="true" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="overflow-x-auto rounded-3xl border mb-12" style={{ borderColor: "var(--border-color)" }}>
                    <table className="w-full text-left text-sm md:text-base">
                        <caption className="sr-only">Plain JavaScript compared with TypeScript</caption>
                        <thead style={{ backgroundColor: "var(--card-bg)" }}>
                            <tr>
                                <th scope="col" className="p-4 md:p-5 font-semibold" style={{ color: "var(--foreground)" }}>Question</th>
                                <th scope="col" className="p-4 md:p-5 font-semibold" style={{ color: "var(--foreground)" }}>Plain JavaScript</th>
                                <th scope="col" className="p-4 md:p-5 font-semibold" style={{ color: "var(--foreground)" }}>TypeScript</th>
                            </tr>
                        </thead>
                        <tbody>
                            {ROWS.map(([q, js, ts]) => (
                                <tr key={q} className="border-t" style={{ borderColor: "var(--border-color)" }}>
                                    <th scope="row" className="p-4 md:p-5 font-semibold align-top" style={{ color: "var(--foreground)" }}>{q}</th>
                                    <td className="p-4 md:p-5 align-top" style={{ color: "var(--secondary-text)" }}>{js}</td>
                                    <td className="p-4 md:p-5 align-top" style={{ color: "var(--secondary-text)" }}>{ts}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="p-6 md:p-8 rounded-3xl border mb-12" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--border-color)" }}>
                    <div className="flex items-start gap-3">
                        <Info className="w-6 h-6 mt-0.5 flex-shrink-0" style={{ color: ACCENT_TEXT }} aria-hidden="true" />
                        <div>
                            <h3 className="text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>What TypeScript will not do for you</h3>
                            <p className="leading-relaxed mb-3" style={{ color: "var(--secondary-text)" }}>
                                Types are removed when the code is compiled; the{" "}
                                <ExtLink href="https://www.typescriptlang.org/docs/handbook/2/basic-types.html">TypeScript handbook calls them erased types</ExtLink>. So data that arrives from forms, APIs or files still has to be validated while the app runs, and logic errors still need tests.
                            </p>
                            <p className="leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                                Node.js can now run TypeScript files directly, but the{" "}
                                <ExtLink href="https://nodejs.org/en/learn/typescript/run-natively">Node.js guide to running TypeScript</ExtLink> notes that it does not report type errors. A separate type-check in CI is still needed.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="text-center">
                    <p className="text-lg font-semibold mb-5" style={{ color: "var(--foreground)" }}>
                        Wondering whether your JavaScript codebase is ready for TypeScript?
                    </p>
                    <CtaButtons primary="Ask an engineer about your codebase" />
                </div>
            </div>
        </section>
    );
}
