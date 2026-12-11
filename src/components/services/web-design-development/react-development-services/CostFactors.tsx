import { Monitor, Plug, Server, Palette, RefreshCw, ShieldAlert, Calculator } from "lucide-react";
import { ACCENT_TEXT, CtaButtons, SectionHeader } from "./shared";

const FACTORS = [
    { icon: Monitor, title: "Screens and user roles", body: "Each extra role, such as admin, manager or customer, adds screens, permissions and tests." },
    { icon: Plug, title: "Integrations", body: "Payments, CRMs, ERPs and third-party APIs each need mapping, error handling and testing." },
    { icon: Server, title: "Rendering approach", body: "Plain React on a CDN is cheaper to host; Next.js with server rendering adds a server to run and monitor." },
    { icon: Palette, title: "Design depth", body: "A custom design system costs more up front than a ready-made UI kit, and pays back on large products." },
    { icon: RefreshCw, title: "Existing code", body: "A new build is planned differently from moving an old Create React App, jQuery or AngularJS front end." },
    { icon: ShieldAlert, title: "Security and compliance", body: "Audit logs, data residency or regulated data add design, review and testing work." },
];

export default function CostFactors() {
    return (
        <section className="py-16 md:py-20" style={{ backgroundColor: "var(--background)" }}>
            <div className="w-full max-w-[1536px] mx-auto px-6 md:px-10 xl:px-12">
                <SectionHeader
                    icon={Calculator}
                    badge="Cost and timeline"
                    title="What affects the cost of"
                    highlight="React development?"
                    intro="React development cost depends mostly on how many screens and user roles the app has, what it connects to, and whether it needs server rendering. A small internal tool and a multi-role SaaS product are very different projects."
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
                        Share your requirements and we&apos;ll estimate the work against these factors.
                    </p>
                    <CtaButtons primary="Get an estimate for your React project" />
                </div>
            </div>
        </section>
    );
}
