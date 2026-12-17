import {
    Accessibility, Blocks, Boxes, Building2, CalendarCheck, CalendarClock, CodeXml, FlaskConical, Gauge, HeartPulse,
    History, Landmark, Layers, ListOrdered, Lock, Milestone, Package, PackageCheck, Plug, Puzzle, RefreshCw, Route,
    Scale, ScanSearch, SearchCheck, ShieldCheck, Target, TestTubes, Trophy, Truck, Users,
} from "lucide-react";
import { ExtLink, InLink, Section, SectionCta, SectionHeader, techTheme } from "@/components/services/web-design-development/tech-page/ui";
import {
    Benefits, CostFactors, DataTable, FitCheck, PartnerChecklist, ProcessTimeline, Standards, TechCta, TechFaq, TechHero,
    UseCases, type FaqItem,
} from "@/components/services/web-design-development/tech-page/sections";
import { techSeo } from "@/components/services/web-design-development/tech-page/seo";

// Technology page 4 of 32 (2 a week from 14 Dec 2026). Angle: long-life business apps and
// getting them back to a supported Angular version. Facts checked on 17 Dec 2026 against
// angular.dev (releases, security, SSR, testing, migrations) and docs.angularjs.org.
// No case study is claimed because none is published for Angular.
//
// DATED FACTS: review when Angular 23 ships (about June 2027). The supported versions appear in
// the description, the hero answer, the version table, the FAQ and the cost section.
const WEB = "/services/web-design-development";
const RELEASES = "https://angular.dev/reference/releases";

// Shown in the FAQ section and sent as FAQPage JSON-LD, so both always match. Plain strings
// only. No question may repeat another page's FAQ.
const FAQS: FaqItem[] = [
    {
        question: "How much do Angular development services cost?",
        answer:
            "For a new app, the cost depends on the number of screens, user roles and connected systems. For an upgrade, it depends on how many major versions you need to cross and how many outside packages have to be replaced. Send Cinute InfoMedia your Angular version and a short description, and we will estimate each step.",
    },
    {
        question: "Which Angular versions are supported right now?",
        answer:
            "As of December 2026, the Angular team supports version 22, which gets regular updates, and version 21, which gets critical fixes and security patches until about June 2027. Versions 2 to 20 are no longer supported.",
    },
    {
        question: "What is the difference between AngularJS and Angular?",
        answer:
            "AngularJS is the original 1.x framework, and its official support ended in January 2022. Angular, from version 2 onwards, is a separate framework written in TypeScript. Because the two work differently, AngularJS screens have to be rewritten rather than updated, and this can be done one section at a time.",
    },
    {
        question: "Can we skip versions when we upgrade Angular?",
        answer:
            "No. The Angular team's guide says to update one major version at a time, for example from 19 to 20 and then from 20 to 21. Each step can be short when the app has good tests, and we release after each one so that problems are easy to trace.",
    },
    {
        question: "Is Angular still a good choice for a new project in 2027?",
        answer:
            "Yes, for large business apps with many screens, long forms and several developers. Angular is maintained by a team at Google and publishes a clear support calendar. For a small website or a quick prototype, a lighter option is usually better.",
    },
    {
        question: "Can Google read pages built with Angular?",
        answer:
            "Yes, if they are rendered on the server or built in advance. Angular draws pages in the browser by default, and its own documentation warns that this can hurt SEO, because search crawlers limit how much JavaScript they run. We add server rendering to any page that needs to be found.",
    },
    {
        question: "Will our staff have to stop work during the upgrade?",
        answer:
            "No. We test each version on a staging copy first and release outside your busy hours. Most steps change the code and not the screens, so people carry on working as usual. We tell you in advance if a screen will look or behave differently.",
    },
    {
        question: "Can you work alongside our in-house Angular team?",
        answer:
            "Yes. We can take on the upgrade while your team keeps building features. The work goes through your repository and your review process, so nothing is merged without your team seeing it.",
    },
];

const { metadata: pageMetadata, schema } = techSeo({
    slug: "angular-development-services",
    name: "Angular",
    title: "Angular Development Services & Upgrades | Cinute",
    description:
        "Angular development services for large business apps, plus step-by-step upgrades. Only Angular 21 and 22 are supported today. Get a free version check.",
    service: {
        name: "Angular Development Services",
        description: "Angular business applications, step-by-step upgrades to a supported Angular version, and staged replacement of AngularJS apps.",
        serviceType: "Angular Development and Version Upgrades",
        offer: "Free Angular version check",
    },
    faqs: FAQS,
    published: "2026-12-17",
    updated: "2026-12-17",
});

export const metadata = pageMetadata;

// The red and pink of the current Angular logo, darkened until white text reaches 4.8:1.
const THEME = techTheme({ hex: "#E90464", gradient: ["#D6193E", "#E00460"], accentText: "--accent-pink-text" });

export default function AngularDevelopmentPage() {
    return (
        <main className="min-h-screen" style={THEME}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            <TechHero
                name="Angular"
                badge={{ icon: CodeXml, label: "Angular development services" }}
                title="Angular Development Services:"
                highlight="Business Apps That Stay Supported"
                answer="Cinute InfoMedia provides Angular development services from Mira Road, Mumbai, to businesses in the US, UK, India, Australia and the UAE. We build large business apps in Angular and bring older ones back to a supported version. As of December 2026, the Angular team supports only versions 21 and 22."
                primary="Get a free Angular version check"
                note="Free and no obligation. Tell us your Angular version, and we'll reply with how far it is from a supported one."
                logo="/images/techstack_logos/angular-logo-hero.svg"
                cards={[
                    { icon: ListOrdered, title: "One version at a time", note: "The official way to upgrade" },
                    { icon: ShieldCheck, title: "Back in support", note: "Security patches reach you again" },
                ]}
                tools={{ label: "Tools in an Angular project", items: ["Angular 22", "TypeScript", "RxJS", "Angular CLI", "Angular Material", "Vitest", "Playwright"] }}
            />

            <Benefits
                heading={{
                    icon: Trophy,
                    badge: "Why Angular",
                    title: "Why larger teams",
                    highlight: "standardise on Angular",
                    intro: "Angular is a web framework maintained by a team at Google. It makes most of the technical choices for you, which suits apps with many screens, many developers and many years ahead of them.",
                }}
                items={[
                    {
                        icon: PackageCheck,
                        title: "The main parts come together",
                        body: "Routing, forms, data requests and testing are all part of Angular, so they are released and updated as one set. Teams spend less time matching libraries, and every project looks familiar to the next developer.",
                        who: "CTO or technical lead",
                        tile: "rose",
                    },
                    {
                        icon: CalendarClock,
                        title: "You can plan upgrades ahead",
                        body: (
                            <>
                                Since version 22, the <ExtLink href={RELEASES}>Angular release policy</ExtLink> has set one major version every 12 months, each supported for 24 months. An upgrade becomes a line in the yearly budget instead of a surprise.
                            </>
                        ),
                        who: "IT manager and finance lead",
                        tile: "sky",
                    },
                    {
                        icon: RefreshCw,
                        title: "Part of every upgrade is automated",
                        body: "Angular's own update command rewrites many routine code changes between versions. People still review and test the result, but they don't have to make every change by hand.",
                        who: "CTO and delivery manager",
                        tile: "violet",
                    },
                    {
                        icon: ShieldCheck,
                        title: "Safer by default",
                        body: (
                            <>
                                The <ExtLink href="https://angular.dev/best-practices/security">Angular security guide</ExtLink> says every value is treated as untrusted, then cleaned or escaped before it reaches the page. That helps block script injection, one of the most common attacks on web apps.
                            </>
                        ),
                        who: "Security and compliance lead",
                        tile: "emerald",
                    },
                ]}
            />

            <Section>
                <SectionHeader
                    icon={CalendarCheck}
                    badge="Version check"
                    title="Is your Angular version"
                    highlight="still supported?"
                    intro="Only Angular 21 and 22 are supported as of December 2026. Angular 2 to 20 no longer get fixes, not even for security. Support for AngularJS, the original 1.x framework, ended in January 2022."
                />
                <DataTable
                    caption="Angular versions and their support status in December 2026"
                    head={["Version", "Status", "Support ends", "What we suggest"]}
                    rows={[
                        ["Angular 22", "Active: regular updates and fixes", "About June 2028", "Stay current with the smaller releases"],
                        ["Angular 21", "Long-term support: critical fixes and security patches only", "About June 2027", "Plan the step to version 22 before then"],
                        ["Angular 2 to 20", "No longer supported", "Already ended", "Upgrade one major version at a time"],
                        ["AngularJS (1.x)", "No longer supported", "January 2022", "Replace it in stages"],
                    ]}
                />
                <p className="text-sm mt-4 mb-12 text-center" style={{ color: "var(--secondary-text)" }}>
                    Source: <ExtLink href={RELEASES}>Angular versioning and releases</ExtLink> and the <ExtLink href="https://docs.angularjs.org/misc/version-support-status">AngularJS support status</ExtLink>, checked on 17 December 2026. Angular 23 is expected around June 2027.
                </p>
                <SectionCta text="Not sure which version you run? It's listed as @angular/core in your project's package.json file." button="Ask us to check your version" />
            </Section>

            <UseCases
                heading={{
                    icon: Target,
                    badge: "Where it fits",
                    title: "Where Angular",
                    highlight: "earns its place",
                    intro: "Angular suits software that people work in all day, where consistent screens and dependable forms matter more than the lightest possible first page.",
                }}
                items={[
                    {
                        icon: Landmark,
                        industry: "Banking and fintech",
                        title: "Review and approval screens",
                        body: <>Loan files, identity checks and two-person approvals, where each role sees different fields. See our <InLink href={`${WEB}/fintech-solutions`}>fintech development</InLink>.</>,
                        tile: "amber",
                    },
                    {
                        icon: HeartPulse,
                        industry: "Healthcare",
                        title: "Records and scheduling",
                        body: <>Patient lists, appointment calendars and long clinical forms with checks on every field, for <InLink href={`${WEB}/healthcare-portals`}>healthcare portals</InLink>.</>,
                        tile: "rose",
                    },
                    {
                        icon: Truck,
                        industry: "Logistics and manufacturing",
                        title: "Tracking and control boards",
                        body: "Dispatch lists, stock levels and production status that refresh while people are looking at them, on office screens and warehouse tablets.",
                        tile: "sky",
                    },
                    {
                        icon: Building2,
                        industry: "Large companies",
                        title: "Internal business systems",
                        body: <>HR, purchasing and reporting tools on top of a <InLink href={`${WEB}/java-spring-boot`}>Java and Spring Boot back end</InLink>, with one look and one set of rules.</>,
                        tile: "blue",
                    },
                    {
                        icon: Blocks,
                        industry: "Software companies",
                        title: "Shared component libraries",
                        body: <>One tested set of tables, forms and dialogs used by several <InLink href={`${WEB}/saas-development-services`}>SaaS products</InLink>, so a fix is made once.</>,
                        tile: "violet",
                    },
                    {
                        icon: History,
                        industry: "Any industry",
                        title: "Replacing an AngularJS app",
                        body: "An app still running on AngularJS, rebuilt in current Angular one section at a time while staff keep working in it.",
                        tile: "emerald",
                    },
                ]}
            />

            <ProcessTimeline
                heading={{
                    icon: Route,
                    badge: "Our process",
                    title: "How we bring Angular apps",
                    highlight: "back into support",
                    intro: "Cinute InfoMedia upgrades Angular one major version at a time, the path the Angular team documents. Every step ends in a working release, so you can pause between steps if your priorities change.",
                }}
                steps={[
                    {
                        icon: ScanSearch,
                        title: "Version and package check",
                        what: "We confirm your Angular, TypeScript and Node.js versions, then check every outside package against the Angular versions ahead.",
                        get: ["The distance to a supported version", "A list of packages that block the way", "An estimate for each step"],
                        you: "Give us read access to the repository.",
                    },
                    {
                        icon: TestTubes,
                        title: "Tests before changes",
                        what: "The most important journeys get automated tests first, so a broken screen is caught by a test run and not by your staff.",
                        get: ["Tests on critical journeys", "A baseline to compare against", "Existing bugs listed separately"],
                        you: "Show us the screens your business can't run without.",
                    },
                    {
                        icon: ListOrdered,
                        title: "One major version at a time",
                        what: "For each version we run Angular's update command, review the automatic changes, fix what is left and release. Then we start on the next one.",
                        get: ["A working release for every version", "A short list of what changed", "A way back if something fails"],
                        you: "Test each release on staging before it goes live.",
                    },
                    {
                        icon: Layers,
                        title: "Newer ways of writing code",
                        what: "Once the versions are in place, Angular's migration tools help move modules to standalone components and templates to the newer syntax, where it's worth doing.",
                        get: ["Less repeated code", "Screens that load when they're opened", "A note on what we left alone, and why"],
                        you: "Choose how far the clean-up should go.",
                    },
                    {
                        icon: Gauge,
                        title: "Speed and public pages",
                        what: "We measure loading on real screens, split up large downloads, and add server rendering to any page customers need to find on Google.",
                        get: ["Before-and-after measurements", "Large downloads split by screen", "Server rendering where it helps"],
                        you: "Tell us which pages customers reach through search.",
                    },
                    {
                        icon: CalendarCheck,
                        title: "A yearly upgrade plan",
                        what: "We leave you a calendar based on Angular's published dates, so the next major version is planned work and not a rescue.",
                        get: ["An upgrade calendar", "Set-up and release notes", "A walkthrough for your developers"],
                        you: "Your team, or ours, runs the next upgrade.",
                    },
                ]}
            />

            <Standards
                heading={{
                    icon: Building2,
                    badge: "For architects and QA leads",
                    title: "The Angular standards",
                    highlight: "we hold ourselves to",
                    intro: "Angular gives a team its structure. Cinute InfoMedia adds the rules below, so that structure survives as the app and the team grow.",
                }}
                items={[
                    { icon: CodeXml, title: "Strict code and strict templates", body: "Strict checking is on for both the code and the screens, so a misspelled field fails the build instead of leaving an empty box on a form." },
                    { icon: Lock, title: "Security switches stay on", body: "Angular's built-in cleaning of values is never bypassed without a written reason and a second reviewer. Access rules are enforced on the server as well as on the screen." },
                    { icon: TestTubes, title: "Component and journey tests", body: "Vitest, the default in new Angular projects, covers components and services. Playwright covers journeys such as approval and payment." },
                    { icon: Boxes, title: "Clear borders between features", body: "Each feature keeps its own screens, routes and data access, and loads only when it's opened. Shared code has a named owner." },
                    { icon: Accessibility, title: "Accessible forms and tables", body: "Labels, error messages, focus order and keyboard use are tested on the long forms and data tables that staff use every day." },
                    { icon: Package, title: "Few outside packages", body: "A package is added only if it keeps up with Angular's releases or can be swapped out easily. Small updates go in regularly, not once a year." },
                ]}
            />

            <FitCheck
                heading={{
                    icon: Scale,
                    badge: "Is Angular right for you?",
                    title: "When Angular is worth it,",
                    highlight: "and when it's too much",
                    intro: "Angular is worth it for large, form-heavy business apps that several developers will maintain for years. For a company website, a small tool or a quick prototype, it brings more structure than the job needs.",
                }}
                columns={[
                    {
                        title: "Angular fits when",
                        items: [
                            "Several teams share one codebase and need the same rules",
                            "The app has long forms, approvals and many user roles",
                            "Audits or contracts require supported software",
                            "Your developers come from Java or C# and like firm structure",
                        ],
                    },
                    {
                        title: "Something lighter fits when",
                        items: [
                            "The site is mostly pages that visitors read",
                            "One or two developers need a small tool quickly",
                            "You want to add one feature to an existing page",
                            "Your team already knows React or Vue well",
                        ],
                    },
                ]}
                table={{
                    caption: "Angular compared with React and Vue",
                    head: ["What has to be decided", "Angular", "React or Vue"],
                    rows: [
                        ["Language", "TypeScript is the standard", "JavaScript or TypeScript, your choice"],
                        ["Page routing", "Built in", "Vue has an official router; React uses a library or framework"],
                        ["Forms and validation", "Built in", "Usually an added library"],
                        ["Project structure", "Set by Angular's tools and style guide", "Agreed by each team"],
                        ["Time to learn", "Longer, because there is more to learn first", "Shorter at the start, with more choices later"],
                    ],
                }}
                note={{
                    title: "What Angular won't do by itself",
                    body: (
                        <>
                            <p>
                                An Angular app is drawn in the browser unless you set it up differently. The{" "}
                                <ExtLink href="https://angular.dev/guide/ssr">Angular guide to server and hybrid rendering</ExtLink> explains why that can mean slower loading, so public pages need server rendering or pages built in advance.
                            </p>
                            <p>
                                If most of your site is public content, <InLink href={`${WEB}/nextjs-development-services`}>Next.js</InLink> or <InLink href={`${WEB}/wordpress-development-services`}>WordPress</InLink> is usually a better fit. For a lighter app, compare our <InLink href={`${WEB}/react-development-services`}>React</InLink> and <InLink href={`${WEB}/vuejs-development-services`}>Vue.js development services</InLink>.
                            </p>
                        </>
                    ),
                }}
            />

            <PartnerChecklist
                heading={{
                    icon: SearchCheck,
                    badge: "Before you sign",
                    title: "How to choose an",
                    highlight: "Angular development company",
                    intro: "We haven't published an Angular case study yet, so use this list to compare any Angular team, ours included.",
                }}
                questions={[
                    "Which Angular versions do their live projects run on today?",
                    "Will they upgrade one major version at a time, with a release after each?",
                    "What will they do about packages that don't support the new version?",
                    "How do they test long forms and user permissions?",
                    "Which of your pages need server rendering, and why?",
                    "Who will plan next year's upgrade after they leave?",
                ]}
                signsTitle="Signs of a healthy Angular codebase"
                signs={[
                    "It runs on a version the Angular team still supports",
                    "It builds with strict TypeScript and strict templates",
                    "Features load when they're opened, not all at once",
                    "Security bypasses are rare, and each has a written reason",
                    "There is a date in the calendar for the next major version",
                ]}
            />

            <CostFactors
                heading={{
                    title: "What an Angular project",
                    highlight: "costs, and why",
                    intro: "A new Angular app is priced by its screens, user roles and connected systems. An upgrade is priced by the number of major versions to cross. Going from version 16 to 22, for example, means six separate steps.",
                }}
                items={[
                    { icon: Milestone, title: "Versions to cross", body: "Each major version is its own step, with its own testing and release." },
                    { icon: Puzzle, title: "Outside packages", body: "An abandoned table or chart library has to be replaced before the upgrade can continue." },
                    { icon: FlaskConical, title: "Tests you already have", body: "Good tests shorten every step. Without them, we cover the key journeys first." },
                    { icon: Users, title: "Screens and user roles", body: "Every extra role adds permissions, form rules and combinations to test." },
                    { icon: Plug, title: "Systems behind the app", body: "Older APIs, single sign-on and reporting tools each need checking and testing." },
                    { icon: History, title: "AngularJS code", body: "AngularJS is a different framework, so those screens are rewritten, not updated." },
                ]}
                cta={{ text: "Send us your package.json file or a short description, and we'll estimate each step.", button: "Get an Angular project estimate" }}
            />

            <TechFaq title="Angular development services: common questions" items={FAQS} />

            <TechCta
                badge="Free Angular version check"
                title="Find out how far your app is"
                highlight="from a supported version"
                body="Send us your Angular version, or read access to the repository. We'll tell you whether it still gets security fixes, what stands in the way of an upgrade, and what each step would take."
                primary="Get a free Angular version check"
            />
        </main>
    );
}
