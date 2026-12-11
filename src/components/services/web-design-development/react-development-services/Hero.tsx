import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Atom, Smartphone, Layers3 } from "lucide-react";
import { ACCENT_TEXT, REACT_GRADIENT, Badge, CtaButtons } from "./shared";

// Date the page content was last changed; used for datePublished/dateModified in the page schema.
// (The visible author/reviewer/date line was removed on the user's request, 11 Dec 2026.)
export const LAST_UPDATED_ISO = "2026-12-11";

export default function Hero() {
    return (
        <section className="relative pt-14 pb-16 overflow-hidden" style={{ backgroundColor: "var(--background)" }}>
            <div
                className="absolute inset-0 z-0 opacity-[0.03]"
                style={{
                    backgroundImage: "linear-gradient(#087EA4 1px, transparent 1px), linear-gradient(90deg, #087EA4 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                }}
            />

            <div className="container mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <div className="space-y-7 text-center lg:text-left">
                        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 text-sm" style={{ color: "var(--secondary-text)" }}>
                            <Link href="/" className="hover:underline">Home</Link>
                            <ChevronRight className="w-4 h-4" aria-hidden="true" />
                            <Link href="/services" className="hover:underline">Services</Link>
                            <ChevronRight className="w-4 h-4" aria-hidden="true" />
                            <Link href="/services/web-design-development" className="hover:underline">Web Design</Link>
                            <ChevronRight className="w-4 h-4" aria-hidden="true" />
                            <span style={{ color: ACCENT_TEXT }}>React</span>
                        </nav>

                        <Badge icon={Atom}>React development services</Badge>

                        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight" style={{ color: "var(--foreground)" }}>
                            React Development Company:{" "}
                            <span style={{ background: REACT_GRADIENT, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                                Plain React or Next.js, Chosen for Your App
                            </span>
                        </h1>

                        {/* Direct answer: the snippet and AI-answer target (40-60 words). */}
                        <p className="text-base md:text-lg leading-relaxed text-balance" style={{ color: "var(--secondary-text)" }}>
                            Cinute InfoMedia is a React development company in Mira Road, Mumbai, building web apps, dashboards and customer
                            portals for businesses in the US, UK, India, Australia and the UAE. Every project starts with one decision: plain
                            React or a framework such as Next.js. You pay only for the architecture your app needs.
                        </p>

                        <CtaButtons primary="Get a free React project review" secondary="Book a 30-minute technical consultation" align="start" />
                        <p className="text-sm" style={{ color: "var(--secondary-text)" }}>
                            Free and no obligation. Tell us what you&apos;re building and we&apos;ll reply with next steps.
                        </p>
                    </div>

                    <div className="relative hidden lg:flex flex-col gap-6">
                        <div className="relative flex items-center justify-center">
                            <div
                                className="relative w-full max-w-lg aspect-square rounded-3xl overflow-hidden border flex items-center justify-center"
                                style={{ borderColor: "rgba(8, 126, 164, 0.2)", background: "linear-gradient(135deg, rgba(8, 126, 164, 0.06), var(--card-bg))" }}
                            >
                                <div className="w-48 h-48 md:w-64 md:h-64 relative">
                                    <Image src="/images/techstack_logos/react-logo.svg" alt="React logo" fill className="object-contain" priority />
                                </div>
                                <div className="absolute w-72 h-72 rounded-full border opacity-20" style={{ borderColor: "#087EA4" }} />
                                <div className="absolute w-96 h-96 rounded-full border opacity-10" style={{ borderColor: "#149ECA" }} />
                            </div>

                            <div className="absolute -bottom-4 -left-4 p-4 rounded-2xl border shadow-xl" style={{ backgroundColor: "var(--card-bg)", borderColor: "rgba(8, 126, 164, 0.2)" }}>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: REACT_GRADIENT }}>
                                        <Smartphone className="w-6 h-6 text-white" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <p className="font-semibold" style={{ color: "var(--foreground)" }}>Web and native</p>
                                        <p className="text-sm" style={{ color: "var(--secondary-text)" }}>One library, two platforms</p>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute -top-4 -right-4 p-4 rounded-2xl border shadow-xl" style={{ backgroundColor: "var(--card-bg)", borderColor: "rgba(20, 158, 202, 0.2)" }}>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: REACT_GRADIENT }}>
                                        <Layers3 className="w-6 h-6 text-white" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <p className="font-semibold" style={{ color: "var(--foreground)" }}>Component-based</p>
                                        <p className="text-sm" style={{ color: "var(--secondary-text)" }}>Build once, reuse everywhere</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-5 rounded-2xl border mt-4" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--border-color)" }}>
                            <p className="text-sm font-semibold mb-3" style={{ color: ACCENT_TEXT }}>Tools we pair with React</p>
                            <div className="flex flex-wrap gap-2">
                                {["React 19", "TypeScript", "Next.js", "Vite", "React Router", "React Native", "Playwright"].map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-3 py-1.5 rounded-full text-xs font-medium border"
                                        style={{ backgroundColor: "rgba(8, 126, 164, 0.05)", borderColor: "rgba(8, 126, 164, 0.15)", color: "var(--foreground)" }}
                                    >
                                        {tech}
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
