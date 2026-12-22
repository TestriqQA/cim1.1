import {
    Accessibility, Blocks, Boxes, BookOpenCheck, CalendarCheck, Calculator, Component, Database, FileCode2, Gauge,
    GitBranch, Hammer, LayoutDashboard, LayoutTemplate, Newspaper, Palette, PanelsTopLeft, PlugZap, Plug, Puzzle,
    RefreshCw, Route, Scale, ScanSearch, SearchCheck, Server, ShieldCheck, SlidersHorizontal, Target, TestTubes,
    TrendingUp, Trophy, ArrowUpCircle, Cpu,
} from "lucide-react";
import { ExtLink, InLink, techTheme } from "@/components/services/web-design-development/tech-page/ui";
import {
    Benefits, CostFactors, FitCheck, PartnerChecklist, ProcessTimeline, Standards, TechCta, TechFaq, TechHero, UseCases,
    type FaqItem,
} from "@/components/services/web-design-development/tech-page/sections";
import { techSeo } from "@/components/services/web-design-development/tech-page/seo";

// Technology page 3 of 32 (2 a week from 14 Dec 2026). Angle: adding Vue to a site that already
// exists, and leaving Vue 2, which stopped getting fixes on 31 December 2023. Facts checked on
// 17 Dec 2026 against vuejs.org, v2.vuejs.org/eol, v3-migration.vuejs.org and nuxt.com.
// No case study is claimed because none is published for Vue.js.
const WEB = "/services/web-design-development";

// Shown in the FAQ section and sent as FAQPage JSON-LD, so both always match. Plain strings
// only. No question may repeat another page's FAQ.
const FAQS: FaqItem[] = [
    {
        question: "How much do Vue.js development services cost?",
        answer:
            "The cost depends on whether you need one feature on an existing page, a full web app, or an upgrade from Vue 2. A single feature is the smallest job. For an upgrade, the biggest factor is how many plugins have no Vue 3 version. Cinute InfoMedia prices each stage separately, so you can approve them one at a time.",
    },
    {
        question: "Is Vue 2 still supported?",
        answer:
            "No. Vue 2 reached end of life on 31 December 2023 and no longer gets new features, updates or fixes from the Vue team. Existing Vue 2 apps keep running, but newly found problems are not fixed in the free version. Paid extended support exists for teams that cannot move yet.",
    },
    {
        question: "How long does it take to move from Vue 2 to Vue 3?",
        answer:
            "It depends on how many components the app has and, above all, on plugins that have no Vue 3 version. We list those blockers first and then estimate each stage. The app stays live between stages, so you are never waiting for one big release.",
    },
    {
        question: "Can you add Vue to our WordPress or Laravel site?",
        answer:
            "Yes. Vue can run as a plain script on a page that another system already builds, so a form, filter or calculator can use Vue while the rest of the site stays as it is. You do not need to rebuild the site or change your CMS.",
    },
    {
        question: "Is Vue.js good for SEO?",
        answer:
            "Yes, when public pages are rendered on the server or built in advance, which is what Nuxt does for Vue. A Vue app that runs only in the browser starts with a mostly empty page, so its content arrives later. Screens behind a login do not need SEO, so plain Vue is fine there.",
    },
    {
        question: "What is the difference between Vue and Nuxt?",
        answer:
            "Vue is the framework for building the interface. Nuxt is built on top of Vue and adds page routing, server rendering and a standard project structure. We use Vue alone for signed-in apps and added features, and Nuxt for public sites that have to be found on Google.",
    },
    {
        question: "Is Vue.js a safe choice for a large application?",
        answer:
            "Yes. Vue has official tools for routing, shared data and testing, and first-class TypeScript support. The Vue team lists the Wikimedia Foundation, NASA and GitLab among the organisations that use it. On a large app, clear coding rules matter more than the choice of framework.",
    },
    {
        question: "Can you take over a Vue app that another team built?",
        answer:
            "Yes. We start with a review of the code, its packages and the hosting set-up, then tell you what is risky, what is out of date and what can wait. After that you can ask us to fix the urgent items only, or to maintain the whole app.",
    },
];

const { metadata: pageMetadata, schema } = techSeo({
    slug: "vuejs-development-services",
    name: "Vue.js",
    title: "Vue.js Development Services & Vue 3 Upgrades | Cinute",
    description:
        "Vue.js development services: add Vue to the site you already have, build a full web app, or move from unsupported Vue 2 to Vue 3. Get a free review.",
    service: {
        name: "Vue.js Development Services",
        description: "Vue.js features added to existing websites, new Vue 3 and Nuxt web apps, and staged upgrades from Vue 2 to Vue 3.",
        serviceType: "Vue.js Development and Vue 3 Migration",
        offer: "Free Vue.js app review",
    },
    faqs: FAQS,
    published: "2026-12-17",
    updated: "2026-12-17",
});

export const metadata = pageMetadata;

// Logo green #41B883 is only 2.5:1 behind white text, so buttons use darker greens.
const THEME = techTheme({ hex: "#41B883", gradient: ["#1F7A55", "#278258"], accentText: "--accent-green-text", solidHeadings: true });

export default function VuejsDevelopmentPage() {
    return (
        <main className="min-h-screen" style={THEME}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            <TechHero
                name="Vue.js"
                badge={{ icon: Component, label: "Vue.js development services" }}
                title="Vue.js Development Services:"
                highlight="Improve Your Site Page by Page"
                answer="Cinute InfoMedia provides Vue.js development services from Mira Road, Mumbai, to businesses in the US, UK, India, Australia and the UAE. We add Vue to websites you already run, build full web apps with it, and move older apps from Vue 2, which stopped getting fixes in December 2023, to Vue 3."
                primary="Get a free Vue.js app review"
                note="Free and no obligation. Share a link to your site or repository, and we'll reply with next steps."
                logo="/images/techstack_logos/vuejs-logo.svg"
                cards={[
                    { icon: LayoutTemplate, title: "Start with one page", note: "Keep the rest of your site" },
                    { icon: ArrowUpCircle, title: "Move to Vue 3", note: "Leave unsupported Vue 2" },
                ]}
                tools={{ label: "Tools in a Vue.js project", items: ["Vue 3", "Nuxt", "Vue Router", "Pinia", "Vite", "TypeScript", "Vitest"] }}
            />

            <Benefits
                heading={{
                    icon: Trophy,
                    badge: "Why Vue.js",
                    title: "Why teams choose Vue.js",
                    highlight: "for existing sites",
                    intro: "Vue is a JavaScript framework for building user interfaces on top of standard HTML, CSS and JavaScript. Its main advantage for a business is that you can adopt it in small steps and see a result before you spend more.",
                }}
                items={[
                    {
                        icon: PlugZap,
                        title: "It fits into the site you have",
                        body: (
                            <>
                                Vue&apos;s own guide to <ExtLink href="https://vuejs.org/guide/extras/ways-of-using-vue.html">ways of using Vue</ExtLink> says it can run as a single script, with no build step. One form or filter can move to Vue while everything around it stays the same.
                            </>
                        ),
                        who: "Founder or business owner",
                        tile: "emerald",
                    },
                    {
                        icon: FileCode2,
                        title: "More of your team can read it",
                        body: "A Vue component keeps its HTML, logic and styles in one file, and the template looks like ordinary HTML. Designers and back-end developers can follow it, so small changes don't always have to wait for a specialist.",
                        who: "Product manager and designers",
                        tile: "sky",
                    },
                    {
                        icon: Puzzle,
                        title: "The main parts are official",
                        body: "Page routing and shared data are handled by Vue Router and Pinia, both official Vue projects. There are fewer outside packages to choose between, and fewer that can be abandoned halfway through your product's life.",
                        who: "CTO or technical lead",
                        tile: "violet",
                    },
                    {
                        icon: TrendingUp,
                        title: "The first version isn't thrown away",
                        body: "The same components can power a widget, a signed-in app or a server-rendered website. You can launch something small, learn from real customers, and keep building on the same code.",
                        who: "Founder and CTO",
                        tile: "amber",
                    },
                ]}
            />

            <FitCheck
                heading={{
                    icon: Scale,
                    badge: "Vue.js or React?",
                    title: "Vue.js or React:",
                    highlight: "which one suits your team",
                    intro: "Choose Vue when you're improving a site that already exists, or when your team is strongest in HTML and CSS. Choose React when native mobile apps are planned, or when your developers already know it well.",
                }}
                columns={[
                    {
                        title: "Vue.js fits when",
                        items: [
                            "You want to improve a Laravel, WordPress or Django site step by step",
                            "Your developers are strongest in HTML, CSS and plain JavaScript",
                            "You'd rather use official tools than compare many libraries",
                            "The same widget has to work on several different websites",
                        ],
                    },
                    {
                        title: "React fits better when",
                        items: [
                            "iOS and Android apps in React Native are on the roadmap",
                            "Your team, or the people you're hiring, already use React",
                            "You depend on a component library that only exists for React",
                            "Your public site already runs on Next.js",
                        ],
                    },
                ]}
                table={{
                    caption: "Vue.js compared with React",
                    head: ["Question", "Vue.js", "React"],
                    rows: [
                        ["Adding it to an existing page", "Can run from one script tag, with no build step", "Possible, but JSX normally needs a build step"],
                        ["How screens are written", "Templates that look like HTML", "JSX, which is markup written inside JavaScript"],
                        ["Routing and shared data", "Official: Vue Router and Pinia", "Chosen from community libraries or a framework"],
                        ["Public pages that must rank", "Nuxt, a framework built on Vue", "Next.js, a framework built on React"],
                        ["Mobile apps", "Through tools such as Ionic or Quasar", "React Native"],
                    ],
                }}
                note={{
                    title: "When Vue on its own isn't enough",
                    body: (
                        <>
                            <p>
                                A Vue app that runs only in the browser starts as a mostly empty page and fills in after its JavaScript loads. That&apos;s fine behind a login, and a problem for pages that must rank. For those we use Nuxt, which comes with{" "}
                                <ExtLink href="https://nuxt.com/docs/getting-started/introduction">server rendering switched on by default</ExtLink>.
                            </p>
                            <p>
                                If your site is mostly articles and landing pages, you may not need Vue at all.{" "}
                                <InLink href={`${WEB}/wordpress-development-services`}>WordPress</InLink> or <InLink href={`${WEB}/astro-framework-services`}>Astro</InLink> is often simpler to run, and we&apos;ll say so if that&apos;s the case.
                            </p>
                        </>
                    ),
                }}
                cta={{
                    text: (
                        <>
                            Still choosing between Vue.js and <InLink href={`${WEB}/react-development-services`}>React</InLink>?
                        </>
                    ),
                    button: "Ask an engineer which one fits",
                }}
            />

            <UseCases
                heading={{
                    icon: Target,
                    badge: "What we build",
                    title: "What you can build",
                    highlight: "with Vue.js",
                    intro: "Vue suits screens where people filter, compare, fill in and book. These are the places where it helps most, from one widget to a whole product.",
                }}
                items={[
                    {
                        icon: Calculator,
                        industry: "Finance and insurance",
                        title: "Calculators and quote forms",
                        body: <>A loan calculator or a multi-step quote form on a page you already have, with results that update as people type. It works well alongside our <InLink href={`${WEB}/fintech-solutions`}>fintech development</InLink>.</>,
                        tile: "amber",
                    },
                    {
                        icon: LayoutDashboard,
                        industry: "Operations teams",
                        title: "Admin panels on Laravel",
                        body: <>Order screens, approval lists and reports on top of a <InLink href={`${WEB}/laravel-php`}>Laravel or PHP back end</InLink>, without replacing the code behind them.</>,
                        tile: "rose",
                    },
                    {
                        icon: CalendarCheck,
                        industry: "Travel and hospitality",
                        title: "Booking and availability",
                        body: <>Date pickers, room choices and prices that respond straight away on <InLink href={`${WEB}/travel-and-hospitality-services`}>travel and hotel websites</InLink>.</>,
                        tile: "sky",
                    },
                    {
                        icon: SlidersHorizontal,
                        industry: "E-commerce",
                        title: "Filters and product configurators",
                        body: <>Size, colour and bundle choices that update the price and the picture together, for <InLink href={`${WEB}/ecommerce-development-company`}>online stores</InLink>.</>,
                        tile: "emerald",
                    },
                    {
                        icon: Newspaper,
                        industry: "Publishing",
                        title: "Content sites with Nuxt",
                        body: <>Server-rendered pages fed by a <InLink href={`${WEB}/headless-traditional-cms`}>headless CMS</InLink>, so search engines can read every article and visitors still get quick page changes.</>,
                        tile: "violet",
                    },
                    {
                        icon: Blocks,
                        industry: "SaaS and partner networks",
                        title: "Widgets for other websites",
                        body: <>A booking box or price list packaged as a standard web component, so partners of your <InLink href={`${WEB}/saas-development-services`}>SaaS product</InLink> can place it on any site.</>,
                        tile: "blue",
                    },
                ]}
            />

            <ProcessTimeline
                heading={{
                    icon: Route,
                    badge: "Our process",
                    title: "How we move an app",
                    highlight: "from Vue 2 to Vue 3",
                    intro: "Cinute InfoMedia upgrades Vue 2 apps in small, tested releases, using the migration build published by the Vue team. Your app stays live throughout. New projects start on Vue 3 and skip these steps.",
                }}
                steps={[
                    {
                        icon: ScanSearch,
                        title: "App and plugin check",
                        what: "We list every package and plugin and find out which ones have a Vue 3 version. Plugins that depend on Vue 2's internal code are the usual blockers, so they come first.",
                        get: ["A list of blockers", "A suggested replacement for each one", "An estimate for every stage"],
                        you: "Give us read access to the repository.",
                    },
                    {
                        icon: TestTubes,
                        title: "Vue 2.7 and a safety net",
                        what: "The app moves to 2.7, the final Vue 2 release, which already includes the newer Composition API. We add automated tests around the journeys that matter most to your business.",
                        get: ["The last Vue 2 release in place", "Tests on your key journeys", "A baseline to compare against"],
                        you: "Tell us which journeys must never break.",
                    },
                    {
                        icon: Hammer,
                        title: "A current build tool",
                        what: "Vue CLI is in maintenance mode, so the project moves to Vite, which the Vue team recommends for new projects. Users see no difference.",
                        get: ["A Vite build", "Shorter, readable build settings", "The same app for your users"],
                        you: "Approve the change to your deployment steps.",
                    },
                    {
                        icon: RefreshCw,
                        title: "Vue 3 in compatibility mode",
                        what: "The migration build is Vue 3 that behaves like Vue 2 and prints a warning wherever old code must change. We clear those warnings one component at a time.",
                        get: ["Your app running on Vue 3 early", "A warning list that keeps shrinking", "Releases that stay small"],
                        you: "Try each release on staging with realistic data.",
                    },
                    {
                        icon: Boxes,
                        title: "Shared data and plugins",
                        what: "Vuex still works but gets no new features, so shared data moves to Pinia. Plugins with no Vue 3 version are replaced, or removed if nobody uses them.",
                        get: ["Typed Pinia stores", "Plugins that are still maintained", "Less unused code"],
                        you: "Decide what to do with features nobody uses.",
                    },
                    {
                        icon: BookOpenCheck,
                        title: "Standard Vue 3 and handover",
                        what: "Compatibility mode is switched off, the app runs on standard Vue 3, and your developers get a walkthrough of what changed and why.",
                        get: ["Standard Vue 3 with nothing left over", "Set-up and release notes", "A walkthrough for your developers"],
                        you: "Your team, or ours, keeps it up to date from here.",
                    },
                ]}
            />

            <Standards
                heading={{
                    icon: Cpu,
                    badge: "For engineering teams",
                    title: "The Vue.js code standards",
                    highlight: "we work to",
                    intro: "Cinute InfoMedia agrees these rules at the start of a Vue project, so the code is still easy to change when the people working on it change.",
                }}
                items={[
                    { icon: FileCode2, title: "TypeScript in new components", body: <>New components use the Composition API with <InLink href={`${WEB}/typescript-development-services`}>TypeScript</InLink>. A separate type-check runs on every change, because a Vite build does not check types by itself.</> },
                    { icon: ShieldCheck, title: "No unsafe HTML", body: "Vue escapes text in templates by default. We keep v-html away from anything a user can type, and never build a template from user input." },
                    { icon: TestTubes, title: "Tests at two levels", body: "Vitest covers components and business rules. Playwright covers journeys such as sign-up and checkout. Both run on every pull request." },
                    { icon: Database, title: "Shared data kept small", body: "Pinia stores hold only what several screens need. Everything else stays inside its component, so a change on one screen doesn't surprise another." },
                    {
                        icon: Gauge,
                        title: "A light first visit",
                        body: <>Screens load when they&apos;re opened and heavy parts load on demand. We check the download size before each release, along with <InLink href="/blog/core-web-vitals-fixes-guide-developers">Core Web Vitals</InLink>.</>,
                    },
                    { icon: Accessibility, title: "Keyboard and screen-reader checks", body: "Menus, dialogs and date pickers are tested with a keyboard and labelled for screen readers, because custom controls are easy to get wrong." },
                ]}
            />

            <CostFactors
                heading={{
                    title: "What decides the price of",
                    highlight: "Vue.js development?",
                    intro: "The price of Vue.js work depends on whether you're adding one feature, building a new app or upgrading from Vue 2. A single feature is the smallest job. An upgrade depends mostly on how many old plugins must be replaced.",
                }}
                items={[
                    { icon: PanelsTopLeft, title: "Feature, app or whole site", body: "One calculator on a page is a small job. A signed-in app with roles and reports is a product of its own." },
                    { icon: GitBranch, title: "Your Vue version today", body: "Vue 2.7 is closer to Vue 3 than older releases, so the upgrade starts further along." },
                    { icon: Puzzle, title: "Plugins and UI library", body: "A component library with a Vue 3 release saves time. One without it has to be replaced screen by screen." },
                    { icon: Server, title: "Server rendering", body: "Nuxt helps public pages rank and load sooner, and adds hosting that somebody has to look after." },
                    { icon: Plug, title: "Systems it connects to", body: "Every API, payment provider or CRM needs its own error handling and testing." },
                    { icon: Palette, title: "Design work", body: "Matching the design you have is quicker than creating a new set of components." },
                ]}
                cta={{ text: "Tell us which of these apply to you, and we'll price each stage on its own.", button: "Get a Vue.js project estimate" }}
            />

            <PartnerChecklist
                heading={{
                    icon: SearchCheck,
                    badge: "Choosing a partner",
                    title: "What to ask a",
                    highlight: "Vue.js development company",
                    intro: "We don't have a published Vue.js case study to show you yet. These questions will help you judge any Vue team, including ours.",
                }}
                questions={[
                    "Would they use Vue for this at all, and what would they use instead?",
                    "Which Vue version do their current projects run on?",
                    "Which of your plugins have no Vue 3 version, and what will replace them?",
                    "How will new features be released while the upgrade is under way?",
                    "Do your public pages need Nuxt, and who will host it?",
                    "Who owns the repository, hosting and accounts when the work ends?",
                ]}
                signsTitle="Signs of a healthy Vue.js codebase"
                signs={[
                    "It runs on Vue 3, or there is a dated plan to get there",
                    "It builds with Vite, not Vue CLI",
                    "Shared data lives in Pinia stores that are easy to find",
                    "v-html is rare and never shows text typed by users",
                    "The journeys that earn money have tests that run on every change",
                ]}
            />

            <TechFaq title="Vue.js development services: common questions" items={FAQS} />

            <TechCta
                badge="Free Vue.js app review"
                title="Show us the page"
                highlight="you'd improve first"
                body="Send a link to your site, or read access to your Vue app. We'll tell you whether Vue is the right tool, what to change first, and what each stage would take."
                primary="Get a free Vue.js app review"
            />
        </main>
    );
}
