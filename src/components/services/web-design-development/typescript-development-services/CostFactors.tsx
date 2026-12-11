import { Files, FlaskConical, SlidersHorizontal, Puzzle, Hammer, GraduationCap, Calculator } from "lucide-react";
import { ACCENT_TEXT, CtaButtons, SECTION_WRAP, SectionHeader } from "./shared";

const FACTORS = [
    { icon: Files, title: "Size of the codebase", body: "More files and modules mean more to convert, review and retest." },
    { icon: FlaskConical, title: "Existing tests", body: "Good test coverage lets us convert faster, because a broken behaviour shows up immediately." },
    { icon: SlidersHorizontal, title: "How strict the result should be", body: "Reaching full strict mode takes longer than stopping at basic checks, and pays back over time." },
    { icon: Puzzle, title: "Untyped libraries", body: "Older libraries without published types need local type definitions written for them." },
    { icon: Hammer, title: "Build tooling", body: "An outdated bundler or custom build scripts may need replacing before TypeScript fits in." },
    { icon: GraduationCap, title: "Your team's involvement", body: "Pairing with your developers and writing a conventions guide adds time, and leaves the code easier to keep." },
];

export default function CostFactors() {
    return (
        <section className="py-16 md:py-20" style={{ backgroundColor: "var(--background)" }}>
            <div className={SECTION_WRAP}>
                <SectionHeader
                    icon={Calculator}
                    badge="Cost and timeline"
                    title="What drives the cost of TypeScript"
                    highlight="development and migration?"
                    intro="The cost of a TypeScript migration depends mainly on how large the JavaScript codebase is, how much of it has tests, and how strict you want the finished code to be. For a new project, the main extra work is defining types early on."
                />
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {FACTORS.map((f) => {
                        const Icon = f.icon;
                        return (
                            <div key={f.title} className="p-6 rounded-3xl border" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--border-color)" }}>
                                <Icon className="w-6 h-6 mb-3" style={{ color: ACCENT_TEXT }} aria-hidden="true" />
                                <h3 className="text-lg font-bold mb-2" style={{ color: "var(--foreground)" }}>{f.title}</h3>
                                <p className="leading-relaxed" style={{ color: "var(--secondary-text)" }}>{f.body}</p>
                            </div>
                        );
                    })}
                </div>
                <div className="text-center">
                    <p className="text-lg mb-5" style={{ color: "var(--secondary-text)" }}>
                        Share your repository or a description of your app, and we&apos;ll estimate each stage separately.
                    </p>
                    <CtaButtons primary="Get a TypeScript migration estimate" />
                </div>
            </div>
        </section>
    );
}
