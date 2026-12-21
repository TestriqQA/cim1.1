import type { CSSProperties, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Calculator, Check, CheckCircle, ChevronRight, ClipboardCheck, Info, MessagesSquare, ScanEye } from "lucide-react";
import FaqSection from "@/components/ui/FaqSection";
import { ACCENT_TEXT, Badge, CtaButtons, GRADIENT, Highlight, Section, SectionCta, SectionHeader, type Heading } from "./ui";

const text = { color: "var(--foreground)" };
const muted = { color: "var(--secondary-text)" };
const cardHover =
    "p-6 md:p-8 rounded-3xl border border-[var(--border-color)] bg-card transition duration-200 ease-out hover:border-[var(--card-accent)] hover:-translate-y-1 motion-reduce:transition-colors motion-reduce:hover:translate-y-0";

/** Icon tile gradient (Tailwind classes) + the card's own hover-border colour. */
const TILES = {
    sky: ["from-sky-500 to-blue-500", "var(--color-sky-500, #0ea5e9)"],
    blue: ["from-blue-600 to-indigo-600", "var(--color-blue-600, #2563eb)"],
    emerald: ["from-emerald-500 to-teal-500", "var(--color-emerald-500, #10b981)"],
    violet: ["from-violet-500 to-indigo-500", "var(--color-violet-500, #8b5cf6)"],
    amber: ["from-amber-500 to-orange-500", "var(--color-amber-500, #f59e0b)"],
    rose: ["from-rose-500 to-pink-500", "var(--color-rose-500, #f43f5e)"],
} as const;
type Tile = keyof typeof TILES;

const CRUMBS = [
    ["Home", "/"],
    ["Services", "/services"],
    ["Web Design", "/services/web-design-development"],
];

type FloatingCard = { icon: LucideIcon; title: string; note: string };

type HeroProps = {
    name: string;
    badge: { icon: LucideIcon; label: string };
    title: string;
    highlight: string;
    /** Direct answer: the snippet and AI-answer target (40-60 words). */
    answer: string;
    primary: string;
    note: string;
    logo: string;
    /** Alt text when the picture is not the technology's own logo. */
    logoAlt?: string;
    cards: [bottom: FloatingCard, top: FloatingCard];
    tools: { label: string; items: string[] };
};

export function TechHero({ name, badge, title, highlight, answer, primary, note, logo, logoAlt = `${name} logo`, cards, tools }: HeroProps) {
    return (
        <section className="relative pt-14 pb-16 overflow-hidden" style={{ backgroundColor: "var(--background)" }}>
            <div
                className="absolute inset-0 z-0 opacity-[0.03]"
                style={{
                    backgroundImage: "linear-gradient(var(--tech-hex) 1px, transparent 1px), linear-gradient(90deg, var(--tech-hex) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                }}
            />
            <div className="container mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <div className="space-y-7 text-center lg:text-left">
                        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 text-sm" style={muted}>
                            {CRUMBS.map(([label, href]) => (
                                <span key={href} className="inline-flex items-center gap-x-2">
                                    <Link href={href} className="hover:underline">{label}</Link>
                                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                                </span>
                            ))}
                            <span style={{ color: ACCENT_TEXT }}>{name}</span>
                        </nav>

                        <Badge icon={badge.icon}>{badge.label}</Badge>

                        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-balance" style={text}>
                            {title} <Highlight>{highlight}</Highlight>
                        </h1>

                        <p className="text-base md:text-lg leading-relaxed text-balance" style={muted}>{answer}</p>

                        <CtaButtons primary={primary} secondary="Book a 30-minute technical consultation" align="start" />
                        <p className="text-sm" style={muted}>{note}</p>
                    </div>

                    <div className="relative hidden lg:flex flex-col gap-6">
                        <div className="relative flex items-center justify-center">
                            <div
                                className="relative w-full max-w-lg aspect-square rounded-3xl overflow-hidden border flex items-center justify-center"
                                style={{ borderColor: "var(--tech-line)", background: "linear-gradient(135deg, var(--tech-tint), var(--card-bg))" }}
                            >
                                <div className="w-40 h-40 md:w-48 md:h-48 relative drop-shadow-xl">
                                    <Image src={logo} alt={logoAlt} fill className="object-contain" priority />
                                </div>
                                <div className="absolute w-72 h-72 rounded-full border opacity-20" style={{ borderColor: "var(--tech-hex)" }} />
                                <div className="absolute w-96 h-96 rounded-full border opacity-10" style={{ borderColor: "var(--tech-hex)" }} />
                            </div>
                            {cards.map(({ icon: Icon, title: cardTitle, note: cardNote }, idx) => (
                                <div
                                    key={cardTitle}
                                    className={`absolute p-4 rounded-2xl border shadow-xl ${idx === 0 ? "-bottom-4 -left-4" : "-top-4 -right-4"}`}
                                    style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--tech-line)" }}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: GRADIENT }}>
                                            <Icon className="w-6 h-6 text-white" aria-hidden="true" />
                                        </div>
                                        <div>
                                            <p className="font-semibold" style={text}>{cardTitle}</p>
                                            <p className="text-sm" style={muted}>{cardNote}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="p-5 rounded-2xl border mt-4" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--border-color)" }}>
                            <p className="text-sm font-semibold mb-3" style={{ color: ACCENT_TEXT }}>{tools.label}</p>
                            <div className="flex flex-wrap gap-2">
                                {tools.items.map((tool) => (
                                    <span
                                        key={tool}
                                        className="px-3 py-1.5 rounded-full text-xs font-medium border"
                                        style={{ backgroundColor: "var(--tech-tint)", borderColor: "var(--tech-line)", color: "var(--foreground)" }}
                                    >
                                        {tool}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

type Benefit = { icon: LucideIcon; title: string; body: ReactNode; who: string; tile: Tile };

/** Four business reasons, each with the reader it matters to. */
export function Benefits({ heading, items }: { heading: Heading; items: Benefit[] }) {
    return (
        <Section tone="card">
            <SectionHeader {...heading} />
            <div className="grid md:grid-cols-2 md:auto-rows-fr gap-8">
                {items.map(({ icon: Icon, title, body, who, tile }) => (
                    <div key={title} className={cardHover} style={{ "--card-accent": TILES[tile][1] } as CSSProperties}>
                        <div className="flex items-start gap-4 mb-4">
                            <div className={`w-14 h-14 flex-shrink-0 rounded-2xl flex items-center justify-center bg-gradient-to-br ${TILES[tile][0]}`}>
                                <Icon className="w-7 h-7 text-white" aria-hidden="true" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold" style={text}>{title}</h3>
                                <p className="text-sm font-semibold mt-1" style={{ color: ACCENT_TEXT }}>Matters most to: {who}</p>
                            </div>
                        </div>
                        <p className="leading-relaxed" style={muted}>{body}</p>
                    </div>
                ))}
            </div>
        </Section>
    );
}

type Table = { caption: string; head: string[]; rows: string[][] };

/** Comparison table; the first cell of each row is its heading. Scrolls sideways on phones. */
export function DataTable({ caption, head, rows }: Table) {
    // Four or more columns don't fit on a phone, so there each row stacks and every cell
    // shows its column name. The roles keep it a table for screen readers while stacked.
    const stack = head.length > 3;
    return (
        <div className="overflow-x-auto rounded-3xl border" style={{ borderColor: "var(--border-color)" }}>
            <table role="table" className={`w-full text-left text-sm md:text-base ${stack ? "max-md:block" : ""}`}>
                <caption className="sr-only">{caption}</caption>
                <thead role="rowgroup" className={stack ? "max-md:hidden" : ""} style={{ backgroundColor: "var(--card-bg)" }}>
                    <tr role="row">
                        {head.map((h) => (
                            <th key={h} role="columnheader" scope="col" className="p-4 md:p-5 font-semibold" style={text}>{h}</th>
                        ))}
                    </tr>
                </thead>
                <tbody role="rowgroup" className={stack ? "max-md:block" : ""}>
                    {rows.map(([first, ...rest]) => (
                        <tr key={first} role="row" className={`border-t ${stack ? "max-md:block max-md:p-4 max-md:first:border-t-0" : ""}`} style={{ borderColor: "var(--border-color)" }}>
                            <th role="rowheader" scope="row" className={`font-semibold align-top md:p-5 ${stack ? "max-md:block max-md:text-base" : "p-4"}`} style={text}>{first}</th>
                            {rest.map((cell, i) => (
                                <td key={head[i + 1]} role="cell" className={`align-top md:p-5 ${stack ? "max-md:block max-md:pt-2" : "p-4"}`} style={muted}>
                                    {stack && <span className="md:hidden font-semibold" style={text}>{head[i + 1]}: </span>}
                                    {cell}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

type FitCheckProps = {
    heading: Heading;
    columns: Array<{ title: string; items: string[] }>;
    table: Table;
    note: { title: string; body: ReactNode };
    cta?: { text: ReactNode; button: string };
};

/** When to choose this technology, when not to, and its honest limits. */
export function FitCheck({ heading, columns, table, note, cta }: FitCheckProps) {
    return (
        <Section>
            <SectionHeader {...heading} />
            <div className="grid md:grid-cols-2 gap-8 mb-12">
                {columns.map((col) => (
                    <div key={col.title} className="p-6 md:p-8 rounded-3xl border" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--border-color)" }}>
                        <h3 className="text-xl font-bold mb-4" style={text}>{col.title}</h3>
                        <ul className="space-y-3">
                            {col.items.map((item) => (
                                <li key={item} className="flex items-start gap-3" style={muted}>
                                    <Check className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: ACCENT_TEXT }} aria-hidden="true" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="mb-12">
                <DataTable {...table} />
            </div>

            <div className={`p-6 md:p-8 rounded-3xl border ${cta ? "mb-12" : ""}`} style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--border-color)" }}>
                <div className="flex items-start gap-3">
                    <Info className="w-6 h-6 mt-0.5 flex-shrink-0" style={{ color: ACCENT_TEXT }} aria-hidden="true" />
                    <div>
                        <h3 className="text-xl font-bold mb-2" style={text}>{note.title}</h3>
                        <div className="space-y-3 leading-relaxed" style={muted}>{note.body}</div>
                    </div>
                </div>
            </div>

            {cta && <SectionCta {...cta} />}
        </Section>
    );
}

type UseCase = { icon: LucideIcon; industry: string; title: string; body: ReactNode; tile: Tile };

export function UseCases({ heading, items }: { heading: Heading; items: UseCase[] }) {
    return (
        <Section tone="card">
            <SectionHeader {...heading} />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 md:auto-rows-fr gap-8">
                {items.map(({ icon: Icon, industry, title, body, tile }) => (
                    <div key={title} className={cardHover} style={{ "--card-accent": TILES[tile][1] } as CSSProperties}>
                        <div className={`w-14 h-14 mb-5 rounded-2xl flex items-center justify-center bg-gradient-to-br ${TILES[tile][0]}`}>
                            <Icon className="w-7 h-7 text-white" aria-hidden="true" />
                        </div>
                        <p className="text-sm font-semibold mb-1" style={{ color: ACCENT_TEXT }}>{industry}</p>
                        <h3 className="text-xl font-bold mb-3" style={text}>{title}</h3>
                        <p className="leading-relaxed" style={muted}>{body}</p>
                    </div>
                ))}
            </div>
        </Section>
    );
}

type Step = { icon: LucideIcon; title: string; what: string; get: string[]; you: string };

/** Numbered timeline: what happens, what the client gets, what we need from them. */
export function ProcessTimeline({ heading, steps }: { heading: Heading; steps: Step[] }) {
    return (
        <section id="process" className="py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: "var(--background)" }}>
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <SectionHeader {...heading} />
                <div className="relative">
                    <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2" style={{ background: "var(--tech-hex)", opacity: 0.5 }} />
                    <ol className="lg:space-y-16">
                        {steps.map((step, idx) => {
                            const Icon = step.icon;
                            const isEven = idx % 2 === 0;
                            const number = String(idx + 1).padStart(2, "0");
                            return (
                                <li key={step.title} className={`group relative flex flex-col items-center ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                                    <div className="w-full lg:w-5/12">
                                        <div
                                            className="p-6 md:p-8 rounded-3xl border border-[color:var(--border-color)] transition-all duration-300 group-hover:shadow-xl group-hover:border-[color:var(--tech-hover)] group-hover:-translate-y-2 motion-reduce:group-hover:translate-y-0"
                                            style={{ backgroundColor: "var(--card-bg)" }}
                                        >
                                            <div className="flex items-center gap-4 mb-4">
                                                <div className="w-12 h-12 flex-shrink-0 rounded-xl flex items-center justify-center text-white" style={{ background: GRADIENT }}>
                                                    <Icon className="w-6 h-6" aria-hidden="true" />
                                                </div>
                                                <h3 className="text-xl font-bold" style={text}>
                                                    <span className="lg:hidden">{number}. </span>{step.title}
                                                </h3>
                                            </div>
                                            <p className="mb-4" style={muted}>{step.what}</p>
                                            <p className="text-sm font-semibold mb-2" style={text}>You get</p>
                                            <ul className="space-y-2 mb-4">
                                                {step.get.map((g) => (
                                                    <li key={g} className="flex items-center gap-2 text-sm" style={muted}>
                                                        <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: ACCENT_TEXT }} aria-hidden="true" />
                                                        <span>{g}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                            <p className="text-sm" style={muted}>
                                                <span className="font-semibold" style={text}>Your part: </span>
                                                {step.you}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="absolute left-1/2 -translate-x-1/2 hidden lg:flex items-center justify-center z-10">
                                        <div className="w-12 h-12 rounded-full border-4 border-muted bg-background flex items-center justify-center transition-all duration-300 group-hover:border-[color:var(--tech-hex)] group-hover:scale-125">
                                            <div className="w-3 h-3 rounded-full bg-muted-foreground transition-colors duration-300 group-hover:bg-[color:var(--tech-hex)]" />
                                        </div>
                                    </div>

                                    <div className={`w-full lg:w-5/12 hidden lg:flex items-center ${isEven ? "justify-start pl-50" : "justify-end pr-50"}`}>
                                        <div aria-hidden="true" className="text-[120px] font-bold leading-none opacity-50 transition-transform duration-300 group-hover:scale-110" style={text}>
                                            {number}
                                        </div>
                                    </div>

                                    {idx < steps.length - 1 && <div className="lg:hidden h-8 w-0.5 bg-gradient-to-b from-[color:var(--tech-hex)] to-transparent opacity-30 my-2" />}
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </div>
        </section>
    );
}

type Point = { icon: LucideIcon; title: string; body: ReactNode };

export function Standards({ heading, items }: { heading: Heading; items: Point[] }) {
    return (
        <Section tone="card">
            <SectionHeader {...heading} />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 md:auto-rows-fr gap-8">
                {items.map(({ icon: Icon, title, body }) => (
                    <div key={title} className="p-6 md:p-8 rounded-3xl border" style={{ backgroundColor: "var(--background)", borderColor: "var(--border-color)" }}>
                        <div className="flex items-center gap-3 mb-3">
                            <Icon className="w-6 h-6 flex-shrink-0" style={{ color: ACCENT_TEXT }} aria-hidden="true" />
                            <h3 className="text-lg font-bold" style={text}>{title}</h3>
                        </div>
                        <p className="leading-relaxed" style={muted}>{body}</p>
                    </div>
                ))}
            </div>
        </Section>
    );
}

/** What moves the price up or down. No prices: the business has not set any. */
export function CostFactors({ heading, items, cta }: { heading: Omit<Heading, "icon" | "badge">; items: Point[]; cta: { text: string; button: string } }) {
    return (
        <Section>
            <SectionHeader icon={Calculator} badge="Cost and timeline" {...heading} />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {items.map(({ icon: Icon, title, body }) => (
                    <div key={title} className="p-6 rounded-3xl border" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--border-color)" }}>
                        <Icon className="w-6 h-6 mb-3" style={{ color: ACCENT_TEXT }} aria-hidden="true" />
                        <h3 className="text-lg font-bold mb-2" style={text}>{title}</h3>
                        <p className="leading-relaxed" style={muted}>{body}</p>
                    </div>
                ))}
            </div>
            <div className="text-center">
                <p className="text-lg mb-5" style={muted}>{cta.text}</p>
                <CtaButtons primary={cta.button} />
            </div>
        </Section>
    );
}

/** For technologies with no case study in /portfolio: says so, and helps buyers judge any team. */
export function PartnerChecklist({ heading, questions, signsTitle, signs }: { heading: Heading; questions: string[]; signsTitle: string; signs: string[] }) {
    return (
        <Section tone="card">
            <SectionHeader {...heading} />
            <div className="grid lg:grid-cols-2 gap-8">
                <div className="p-6 md:p-8 rounded-3xl border" style={{ backgroundColor: "var(--background)", borderColor: "var(--tech-line)" }}>
                    <div className="flex items-center gap-3 mb-4">
                        <ClipboardCheck className="w-6 h-6 flex-shrink-0" style={{ color: ACCENT_TEXT }} aria-hidden="true" />
                        <h3 className="text-2xl font-bold" style={text}>Questions to ask</h3>
                    </div>
                    <ol className="space-y-3 list-decimal pl-5" style={muted}>
                        {questions.map((q) => (
                            <li key={q} className="leading-relaxed">{q}</li>
                        ))}
                    </ol>
                </div>
                <div className="p-6 md:p-8 rounded-3xl border" style={{ backgroundColor: "var(--background)", borderColor: "var(--border-color)" }}>
                    <div className="flex items-center gap-3 mb-4">
                        <ScanEye className="w-6 h-6 flex-shrink-0" style={{ color: ACCENT_TEXT }} aria-hidden="true" />
                        <h3 className="text-2xl font-bold" style={text}>{signsTitle}</h3>
                    </div>
                    <ul className="space-y-3 list-disc pl-5" style={muted}>
                        {signs.map((s) => (
                            <li key={s} className="leading-relaxed">{s}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </Section>
    );
}

export type FaqItem = { question: string; answer: string };

export function TechFaq({ title, items }: { title: string; items: FaqItem[] }) {
    return <FaqSection id="faq" faqs={items.map((f) => ({ q: f.question, a: f.answer }))} accent={ACCENT_TEXT} title={title} />;
}

export function TechCta({ badge, title, highlight, body, primary }: { badge: string; title: string; highlight: string; body: string; primary: string }) {
    return (
        <section className="py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: "var(--background)" }}>
            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto px-6 md:px-16 text-center">
                    <div className="mb-8">
                        <Badge icon={MessagesSquare}>{badge}</Badge>
                    </div>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight" style={text}>
                        {title} <Highlight>{highlight}</Highlight>
                    </h2>
                    <p className="text-xl mb-10 max-w-2xl mx-auto" style={muted}>{body}</p>
                    <CtaButtons primary={primary} secondary="Book a 30-minute technical consultation" />
                    <p className="text-sm mt-6" style={muted}>Free and no obligation.</p>
                </div>
            </div>
        </section>
    );
}
