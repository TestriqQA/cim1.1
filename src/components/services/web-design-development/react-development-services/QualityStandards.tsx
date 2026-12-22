import type { ReactNode } from "react";
import { FileCode2, TestTubes, Lock, Gauge, Accessibility, BookOpen, Cpu } from "lucide-react";
import { ACCENT_TEXT, InLink, SectionHeader } from "./shared";

type Standard = { icon: typeof Lock; title: string; body: ReactNode };

export default function QualityStandards() {
    const standards: Standard[] = [
        {
            icon: FileCode2,
            title: "TypeScript by default",
            body: <>Components, props and API responses are <InLink href="/services/web-design-development/typescript-development-services">typed</InLink>, so a field that changes shape is flagged in the editor, not reported by a customer. Server data and screen state are kept apart, which keeps screens consistent.</>,
        },
        {
            icon: TestTubes,
            title: "Tests that run on every change",
            body: "Unit and component tests cover business rules, and end-to-end tests with Playwright cover critical journeys such as sign-up and payment. They run automatically on each pull request.",
        },
        {
            icon: Lock,
            title: "Security in the front end",
            body: "React escapes values rendered in JSX by default, and we avoid injecting raw HTML. Secrets stay on the server, never in the browser bundle, and dependencies are checked for known issues before release.",
        },
        {
            icon: Gauge,
            title: "Performance budgets",
            body: (
                <>
                    Code is split by route, heavy components load only when needed, and Core Web Vitals are measured before launch. Our{" "}
                    <InLink href="/blog/core-web-vitals-fixes-guide-developers">Core Web Vitals guide for developers</InLink> explains the checks.
                </>
            ),
        },
        {
            icon: Accessibility,
            title: "Accessibility checks",
            body: "Semantic HTML, keyboard navigation, visible focus, labelled form fields and colour contrast are part of every QA round, so more people can use the product.",
        },
        {
            icon: BookOpen,
            title: "Documentation for handover",
            body: "A setup guide, a short architecture note and a list of every external service and account the app depends on, so another team can take over without guesswork.",
        },
    ];

    return (
        <section className="py-16 md:py-20" style={{ backgroundColor: "var(--card-bg)" }}>
            <div className="w-full max-w-[1536px] mx-auto px-6 md:px-10 xl:px-12">
                <SectionHeader
                    icon={Cpu}
                    badge="For technical leads"
                    title="React architecture and"
                    highlight="quality standards"
                    intro="Cinute InfoMedia's React projects ship with typed code, automated tests, security checks and written documentation, so your own team can maintain the app after handover."
                />
                <div className="grid md:grid-cols-2 lg:grid-cols-3 md:auto-rows-fr gap-8">
                    {standards.map((s) => {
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
