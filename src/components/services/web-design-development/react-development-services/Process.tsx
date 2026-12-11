import { Compass, PenTool, GitBranch, Code, TestTube2, PackageCheck, CheckCircle, Workflow } from "lucide-react";
import { ACCENT_TEXT, REACT_GRADIENT, SectionHeader } from "./shared";

const STEPS = [
    {
        icon: Compass,
        title: "Discovery and the architecture decision",
        what: "We review your goals, your users and any existing code, then recommend plain React or Next.js and explain why.",
        get: ["A written architecture recommendation", "Scope for the first release", "An estimate you can plan around"],
        you: "Your product owner joins a discovery workshop.",
    },
    {
        icon: PenTool,
        title: "UX and component design",
        what: "We design the key screens as a clickable prototype and list the reusable components the app will share.",
        get: ["A clickable prototype to test with users", "A component inventory", "Agreed user flows"],
        you: "You approve the flows before any build starts.",
    },
    {
        icon: GitBranch,
        title: "Project setup in your accounts",
        what: "The code repository, hosting and continuous integration are created in your organisation, not ours.",
        get: ["Access to the code from day one", "A staging site that updates automatically", "Automated checks on every change"],
        you: "You create or share the GitHub or GitLab and hosting accounts.",
    },
    {
        icon: Code,
        title: "Build in two-week sprints",
        what: "Features are built in priority order and shown working on staging at the end of each sprint.",
        get: ["A demo every sprint", "Short written notes on what shipped", "A visible backlog for the next sprint"],
        you: "Your product manager attends demos and sets the next priorities.",
    },
    {
        icon: TestTube2,
        title: "Testing and launch",
        what: "Automated and manual testing, accessibility and performance checks, then a planned production release.",
        get: ["A test summary", "A launch checklist", "A rollback plan if something goes wrong"],
        you: "You sign off the release on staging.",
    },
    {
        icon: PackageCheck,
        title: "Handover and support",
        what: "We hand over documentation, credentials and a walkthrough, then support the app if you want us to.",
        get: ["Setup and architecture documents", "A list of every service the app uses", "An optional support plan"],
        you: "Your team, or ours, takes over day-to-day running.",
    },
];

export default function Process() {
    return (
        <section id="process" className="py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: "var(--background)" }}>
            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <SectionHeader
                    icon={Workflow}
                    badge="How we deliver"
                    title="How we deliver a"
                    highlight="React project"
                    intro="Cinute InfoMedia delivers React projects in six steps. At each step you receive something you can review, so progress is never just a status update."
                />

                <div className="relative">
                    <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2" style={{ background: "#087EA4", opacity: 0.5 }} />
                    <ol className="lg:space-y-16">
                        {STEPS.map((step, idx) => {
                            const Icon = step.icon;
                            const isEven = idx % 2 === 0;
                            const number = String(idx + 1).padStart(2, "0");
                            return (
                                <li key={step.title} className={`group relative flex flex-col items-center ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                                    <div className="w-full lg:w-5/12">
                                        <div
                                            className="p-6 md:p-8 rounded-3xl border transition-all duration-300 group-hover:shadow-xl group-hover:border-[#087EA4]/50 group-hover:-translate-y-2 motion-reduce:group-hover:translate-y-0"
                                            style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--border-color)" }}
                                        >
                                            <div className="flex items-center gap-4 mb-4">
                                                <div className="w-12 h-12 flex-shrink-0 rounded-xl flex items-center justify-center text-white" style={{ background: REACT_GRADIENT }}>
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
                                        <div className="w-12 h-12 rounded-full border-4 border-muted bg-background flex items-center justify-center transition-all duration-300 group-hover:border-[#087EA4] group-hover:scale-125">
                                            <div className="w-3 h-3 rounded-full bg-muted-foreground transition-colors duration-300 group-hover:bg-[#087EA4]" />
                                        </div>
                                    </div>

                                    <div className={`w-full lg:w-5/12 hidden lg:flex items-center ${isEven ? "justify-start pl-50" : "justify-end pr-50"}`}>
                                        <div aria-hidden="true" className="text-[120px] font-bold leading-none opacity-50 transition-transform duration-300 group-hover:scale-110" style={{ color: "var(--foreground)" }}>
                                            {number}
                                        </div>
                                    </div>

                                    {idx < STEPS.length - 1 && <div className="lg:hidden h-8 w-0.5 bg-gradient-to-b from-[#087EA4] to-transparent opacity-30 my-2" />}
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </div>
        </section>
    );
}
