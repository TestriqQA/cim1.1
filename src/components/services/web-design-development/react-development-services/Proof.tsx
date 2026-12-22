import Link from "next/link";
import { ArrowRight, BadgeCheck, ClipboardCheck } from "lucide-react";
import { ACCENT_TEXT, REACT_GRADIENT, SectionHeader } from "./shared";

// Only real work goes here. Facts below are from src/data/portfolio.ts (youtoocanrun-race-platforms).
const CHECKLIST = [
    "Ask to see a live React product and who on their team built it.",
    "Ask whether they would use plain React or Next.js for your app, and why.",
    "Ask to see the tests and the automated pipeline on a past project.",
    "Confirm the code, hosting and accounts will be in your name.",
    "Ask exactly what documentation you receive at handover.",
];

export default function Proof() {
    return (
        <section className="py-16 md:py-20" style={{ backgroundColor: "var(--card-bg)" }}>
            <div className="w-full max-w-[1536px] mx-auto px-6 md:px-10 xl:px-12">
                <SectionHeader
                    icon={BadgeCheck}
                    badge="Proof"
                    title="React work"
                    highlight="we can show you"
                    intro="Cinute InfoMedia built and still maintains a public React platform that runners use to enter races before registration closes."
                />
                <div className="grid lg:grid-cols-2 gap-8">
                    <div className="p-6 md:p-8 rounded-3xl border flex flex-col" style={{ backgroundColor: "var(--background)", borderColor: "rgba(8, 126, 164, 0.3)" }}>
                        <p className="text-sm font-semibold mb-2" style={{ color: ACCENT_TEXT }}>Case study · YouTooCanRun</p>
                        <h3 className="text-2xl font-bold mb-3" style={{ color: "var(--foreground)" }}>A React race registration platform</h3>
                        <p className="leading-relaxed mb-4" style={{ color: "var(--secondary-text)" }}>
                            On racesregistrations.com, runners find races by city, distance and date, see which entries are still open, and register before the deadline.
                            Cinute InfoMedia took the platform from requirements to deployment, fixed the findings of a security audit, and has maintained it since.
                        </p>
                        <ul className="space-y-2 mb-6 text-sm" style={{ color: "var(--secondary-text)" }}>
                            <li>Built with: React (registration platform)</li>
                            <li>Scope: full lifecycle, security audit remediation, ongoing maintenance</li>
                        </ul>
                        <Link
                            href="/portfolio/youtoocanrun-race-platforms"
                            className="rd-cta mt-auto self-start inline-flex items-center gap-2 px-6 py-3 rounded-md font-semibold text-white transition-transform hover:scale-105 focus-visible:outline-none focus-visible:scale-105"
                            style={{ background: REACT_GRADIENT }}
                        >
                            Read the YouTooCanRun case study
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                    </div>

                    <div className="p-6 md:p-8 rounded-3xl border" style={{ backgroundColor: "var(--background)", borderColor: "var(--border-color)" }}>
                        <div className="flex items-center gap-3 mb-4">
                            <ClipboardCheck className="w-6 h-6" style={{ color: ACCENT_TEXT }} aria-hidden="true" />
                            <h3 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>How to judge any React agency</h3>
                        </div>
                        <ol className="space-y-3 list-decimal pl-5" style={{ color: "var(--secondary-text)" }}>
                            {CHECKLIST.map((item) => (
                                <li key={item} className="leading-relaxed">{item}</li>
                            ))}
                        </ol>
                    </div>
                </div>
            </div>
        </section>
    );
}
