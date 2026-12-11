import { Check, Scale, XCircle } from "lucide-react";
import { ACCENT_TEXT, CtaButtons, ExtLink, InLink, SectionHeader } from "./shared";

const ROWS: Array<[string, string, string]> = [
    ["Search visibility of public pages", "Weaker by default: content is drawn in the browser after JavaScript loads", "Strong: pages can be rendered on the server or at build time"],
    ["First load on a slow phone", "Depends on bundle size, so code-splitting is essential", "Faster first view, because HTML arrives ready to display"],
    ["Hosting", "Static files on any CDN, no server to run", "A Node.js server or serverless platform; static export is also possible"],
    ["Best fit", "Logged-in apps, dashboards, internal tools", "Marketing sites, e-commerce, and content plus an app"],
    ["What your team must know", "React and one build tool", "React plus Next.js routing, caching and server features"],
];

export default function WhenToUse() {
    return (
        <section className="py-16 md:py-20" style={{ backgroundColor: "var(--background)" }}>
            <div className="w-full max-w-[1536px] mx-auto px-6 md:px-10 xl:px-12">
                <SectionHeader
                    icon={Scale}
                    badge="Plain React or Next.js?"
                    title="When plain React is right,"
                    highlight="and when Next.js is better"
                    intro="Choose plain React, built with a tool like Vite, when the app sits behind a login and search engines never need to read it. Choose Next.js when public pages must rank in Google, load fast on the first visit, or mix static and live content."
                />

                <p className="max-w-3xl mx-auto text-center mb-10 leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                    The React team now{" "}
                    <ExtLink href="https://react.dev/learn/creating-a-react-app">recommends starting most new apps with a framework</ExtLink>, and Google&apos;s web.dev guide to{" "}
                    <ExtLink href="https://web.dev/articles/rendering-on-the-web">rendering on the web</ExtLink> favours server or static rendering over browser-only rendering. Cinute InfoMedia follows that advice for public pages and still uses plain React where a framework adds cost without benefit.
                </p>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    {[
                        {
                            title: "Plain React fits when",
                            items: [
                                "The app lives behind a login: dashboards, admin panels, internal tools",
                                "No one needs to find these screens on Google",
                                "You want cheap, simple hosting on a CDN with no server",
                                "Your API already runs separately, for example on Node.js, Django or Laravel",
                            ],
                        },
                        {
                            title: "Next.js fits when",
                            items: [
                                "Public pages need to rank in search and look right when shared",
                                "First-load speed on mobile affects sales or sign-ups",
                                "Forms, sign-in or data fetching are easier to run on the server",
                                "Editors publish content from a CMS alongside the app",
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
                        <caption className="sr-only">Plain React compared with Next.js</caption>
                        <thead style={{ backgroundColor: "var(--card-bg)" }}>
                            <tr>
                                <th scope="col" className="p-4 md:p-5 font-semibold" style={{ color: "var(--foreground)" }}>Criteria</th>
                                <th scope="col" className="p-4 md:p-5 font-semibold" style={{ color: "var(--foreground)" }}>Plain React (Vite)</th>
                                <th scope="col" className="p-4 md:p-5 font-semibold" style={{ color: "var(--foreground)" }}>Next.js</th>
                            </tr>
                        </thead>
                        <tbody>
                            {ROWS.map(([c, a, b]) => (
                                <tr key={c} className="border-t" style={{ borderColor: "var(--border-color)" }}>
                                    <th scope="row" className="p-4 md:p-5 font-semibold align-top" style={{ color: "var(--foreground)" }}>{c}</th>
                                    <td className="p-4 md:p-5 align-top" style={{ color: "var(--secondary-text)" }}>{a}</td>
                                    <td className="p-4 md:p-5 align-top" style={{ color: "var(--secondary-text)" }}>{b}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="p-6 md:p-8 rounded-3xl border mb-12" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--border-color)" }}>
                    <div className="flex items-start gap-3">
                        <XCircle className="w-6 h-6 mt-0.5 flex-shrink-0" style={{ color: ACCENT_TEXT }} aria-hidden="true" />
                        <div>
                            <h3 className="text-xl font-bold mb-2" style={{ color: "var(--foreground)" }}>When React is not the right tool at all</h3>
                            <p className="leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                                If your site is mostly pages that editors update each week, a CMS such as{" "}
                                <InLink href="/services/web-design-development/wordpress-development-services">WordPress</InLink> or a{" "}
                                <InLink href="/services/web-design-development/headless-traditional-cms">headless CMS</InLink> is usually simpler and cheaper to run. If you need one interactive widget on an existing site, a little plain JavaScript may be enough. We will tell you if that is the case.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="text-center">
                    <p className="text-lg font-semibold mb-5" style={{ color: "var(--foreground)" }}>
                        Not sure whether plain React or{" "}
                        <InLink href="/services/web-design-development/nextjs-development-services">Next.js</InLink> fits your project?
                    </p>
                    <CtaButtons primary="Talk to an engineer about your app" />
                </div>
            </div>
        </section>
    );
}
