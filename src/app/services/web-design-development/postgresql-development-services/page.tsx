import {
    ArchiveRestore, BadgeCheck, Building2, CalendarClock, ChartColumn, ClipboardList, Clock, Database, DatabaseZap,
    FileSpreadsheet, FolderSync, Gauge, HeartPulse, KeyRound, Landmark, LifeBuoy, ListChecks, Lock, Map, MoveRight, Route,
    Scale, ScanSearch, SearchCheck, Server, ShieldCheck, ShoppingCart, Target, Trophy, Users, Wrench,
} from "lucide-react";
import { ExtLink, InLink, Section, SectionCta, SectionHeader, techTheme } from "@/components/services/web-design-development/tech-page/ui";
import {
    Benefits, CostFactors, DataTable, FitCheck, PartnerChecklist, ProcessTimeline, Standards, TechCta, TechFaq, TechHero,
    UseCases, type FaqItem,
} from "@/components/services/web-design-development/tech-page/sections";
import { techSeo } from "@/components/services/web-design-development/tech-page/seo";

// Technology page 6 of 32. Angle: PostgreSQL 14 lost community support on 12 November 2026, so
// start with the version, then backups and slow pages. Facts checked on 25 Dec 2026 against
// postgresql.org, docs.aws.amazon.com, docs.cloud.google.com, learn.microsoft.com, dev.mysql.com
// and wordpress.org. No case study is claimed because none is published for PostgreSQL.
//
// BRAND RULES (postgresql.org/about/policies/trademarks): the names may be used in true, factual
// statements. The elephant logo may not be shown beside other logos, so the hero picture is our
// own drawing. Don't imply that the PostgreSQL project endorses us.
//
// DATED FACTS: review by 1 February 2027 (Azure and Google dates for version 14) and again in
// September 2027, when version 20 is planned. Dates appear in both tables and in the FAQ.
const WEB = "/services/web-design-development";
const PG = "https://www.postgresql.org";
const DOCS = `${PG}/docs/current`;
const VERSIONS = `${PG}/support/versioning/`;
const RDS = "https://docs.aws.amazon.com/AmazonRDS/latest/PostgreSQLReleaseNotes/postgresql-release-calendar.html";
const GOOGLE = "https://cloud.google.com/sql/docs/postgres/db-versions";
const AZURE = "https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/concepts-version-policy";

// Shown in the FAQ section and sent as FAQPage JSON-LD, so both always match. Plain strings
// only. No question may repeat another page's FAQ.
const FAQS: FaqItem[] = [
    {
        question: "Is PostgreSQL 14 still supported?",
        answer:
            "Not by the PostgreSQL project. Version 14 got its last update on 12 November 2026, so new security holes in it won't be fixed there. Amazon, Google and Microsoft support it a little longer on their own database services, with standard support ending between 31 January and 28 February 2027.",
    },
    {
        question: "Which PostgreSQL version should we upgrade to?",
        answer:
            "Version 17 or 18 suits most live systems today. They get fixes until November 2029 and November 2030. Version 19 came out on 19 November 2026, so check first that your host and your add-ons support it. You can jump straight to the new version without installing the ones in between.",
    },
    {
        question: "How long will our app be offline during a PostgreSQL upgrade?",
        answer:
            "It depends on the size of the database and the method. We rehearse the upgrade on a copy of your data, measure the pause, and tell you the result before you agree to a date. If the pause is too long for your business, we plan a method that keeps the old database running while the new one catches up.",
    },
    {
        question: "Is PostgreSQL free for commercial use?",
        answer:
            "Yes. PostgreSQL is open source, and its license lets any company use, change and share it without paying a fee. You still pay for the server or cloud service it runs on, and for the people who look after it.",
    },
    {
        question: "Should we choose PostgreSQL or MySQL for a business app?",
        answer:
            "Both are proven and free to start with. We usually suggest PostgreSQL for apps with detailed reports, strict rules or map data, and MySQL for WordPress sites. If your current database works well and is still supported, changing it for its own sake is rarely worth the money.",
    },
    {
        question: "Can you move our data from Excel, MySQL or Oracle to PostgreSQL?",
        answer:
            "Yes. We map every table and column, move a test copy, and compare record counts and totals with the old system before anything goes live. Data from spreadsheets usually needs cleaning first, because the same customer is often written in several ways.",
    },
    {
        question: "Why has our PostgreSQL database become slow?",
        answer:
            "The usual reasons are a missing index, a query that reads far more rows than it needs, or routine cleanup that can't keep up. A bigger server can hide these problems for a while, but it doesn't remove them. We find the queries that cost the most time and fix those first.",
    },
    {
        question: "Can PostgreSQL store data for AI search?",
        answer:
            "Yes. A free add-on called pgvector lets PostgreSQL store the number lists that AI models use to compare meaning, next to your normal records. For many projects that avoids paying for a separate AI database. It needs PostgreSQL 15 or newer.",
    },
];

const { metadata: pageMetadata, schema } = techSeo({
    slug: "postgresql-development-services",
    name: "PostgreSQL",
    title: "PostgreSQL Development & Upgrade Services | Cinute",
    description:
        "PostgreSQL development, upgrades and support. Version 14 lost its support in November 2026: get a free check of your version, backups and speed.",
    service: {
        name: "PostgreSQL Development and Upgrade Services",
        description: "Designing, upgrading, moving, speeding up and maintaining PostgreSQL databases for websites and business applications.",
        serviceType: "Database Development, Upgrade and Maintenance",
        offer: "Free PostgreSQL check",
    },
    faqs: FAQS,
    published: "2026-12-25",
    updated: "2026-12-25",
});

export const metadata = pageMetadata;

// Slate blue: white text reaches more than 5:1 on both shades. Headings use the text colour,
// because the gradient looks dim on the dark theme.
const THEME = techTheme({ hex: "#4A86B8", gradient: ["#2A5A85", "#336791"], accentText: "--accent-sky-text", solidHeadings: true });

export default function PostgresqlDevelopmentPage() {
    return (
        <main className="min-h-screen" style={THEME}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            <TechHero
                name="PostgreSQL"
                badge={{ icon: Database, label: "PostgreSQL development" }}
                title="PostgreSQL Development and Upgrade Services"
                highlight="for Data You Can't Lose"
                answer="Cinute InfoMedia designs, upgrades and looks after PostgreSQL databases for companies in the US, UK, India, Australia and the UAE. We work from Mira Road, Mumbai. We start with your version, your backups and your slowest pages, because PostgreSQL 14 stopped getting fixes on 12 November 2026."
                primary="Get a free PostgreSQL check"
                note="Free and no obligation. Tell us your version and where the database runs, and we'll reply with what to look at first. Don't send passwords."
                logo="/images/services/database-care-hero.svg"
                logoAlt="Database with a shield and a support calendar"
                cards={[
                    { icon: CalendarClock, title: "A version that gets fixes", note: "We check the support date first" },
                    { icon: ArchiveRestore, title: "Backups that restore", note: "Tested, not just switched on" },
                ]}
                tools={{ label: "Often used in a PostgreSQL project", items: ["PostGIS", "pgvector", "pg_stat_statements", "PgBouncer", "Amazon RDS", "Google Cloud SQL", "Azure Database"] }}
            />

            <Benefits
                heading={{
                    icon: Trophy,
                    badge: "Why PostgreSQL",
                    title: "What a business gains",
                    highlight: "from a PostgreSQL database",
                    intro: "PostgreSQL® is a free database with more than 40 years of development behind it. It keeps orders, customers, bookings and payments in one place, and it's strict about keeping them correct.",
                }}
                items={[
                    {
                        icon: BadgeCheck,
                        title: "Records that stay correct",
                        body: (
                            <>
                                An order and its payment can be saved as one step, so a crash doesn&apos;t leave half an order behind. Rules inside the database can refuse a booking without a customer or a price below zero, whichever app sends it. The project says it has met the strict <ExtLink href={`${PG}/about/`}>ACID standard since 2001</ExtLink>.
                            </>
                        ),
                        who: "Owner and finance lead",
                        tile: "emerald",
                    },
                    {
                        icon: KeyRound,
                        title: "No license bill",
                        body: (
                            <>
                                The <ExtLink href={`${PG}/about/licence/`}>PostgreSQL License</ExtLink> lets you use it without a fee, for any number of users. You pay for hosting and care, and you can change host or developer without buying it again.
                            </>
                        ),
                        who: "Finance lead and CTO",
                        tile: "sky",
                    },
                    {
                        icon: Clock,
                        title: "You can go back in time",
                        body: (
                            <>
                                With <ExtLink href={`${DOCS}/continuous-archiving.html`}>continuous backup</ExtLink> set up, a database can be restored to a chosen moment, such as the minute before somebody deleted the wrong records.
                            </>
                        ),
                        who: "Operations manager",
                        tile: "violet",
                    },
                    {
                        icon: Map,
                        title: "One database for more jobs",
                        body: (
                            <>
                                It can search text, store flexible data and, with free add-ons, handle maps through <ExtLink href="https://postgis.net/">PostGIS</ExtLink> and AI search through <ExtLink href="https://github.com/pgvector/pgvector">pgvector</ExtLink>. That can mean fewer separate systems to pay for.
                            </>
                        ),
                        who: "CTO and product lead",
                        tile: "amber",
                    },
                ]}
            />

            <Section>
                <SectionHeader
                    icon={CalendarClock}
                    badge="Version check"
                    title="Is your PostgreSQL version"
                    highlight="still getting fixes?"
                    intro="Each main version is supported for five years. After that, new security holes in it stay open. Version 14 reached that point on 12 November 2026."
                />
                <DataTable
                    caption="PostgreSQL versions and their support dates, checked in December 2026"
                    head={["Your version", "Status today", "Supported until", "What we suggest"]}
                    rows={[
                        ["PostgreSQL 13 or older", "No longer supported", "13 November 2025 for version 13", "Upgrade as soon as you can"],
                        ["PostgreSQL 14", "No longer supported", "12 November 2026", "Upgrade now to 17 or 18"],
                        ["PostgreSQL 15", "Supported, in its last year", "11 November 2027", "Plan the upgrade for 2027"],
                        ["PostgreSQL 16", "Supported", "9 November 2028", "Install the small updates"],
                        ["PostgreSQL 17", "Supported", "8 November 2029", "A good choice for live systems"],
                        ["PostgreSQL 18", "Supported", "14 November 2030", "A good choice for live systems"],
                        ["PostgreSQL 19", "New since 19 November 2026", "19 November 2031", "Check your host and add-ons first"],
                    ]}
                />
                <h3 className="text-xl md:text-2xl font-bold mt-14 mb-3 text-center" style={{ color: "var(--foreground)" }}>
                    PostgreSQL 14 on a cloud service: when does your host stop?
                </h3>
                <p className="text-base mb-6 text-center max-w-3xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                    Cloud companies keep it running a little longer, but each one uses its own date.
                </p>
                <DataTable
                    caption="When standard support for PostgreSQL 14 ends on three cloud services, checked in December 2026"
                    head={["Where it runs", "Standard support ends", "What happens next"]}
                    rows={[
                        ["Azure Database for PostgreSQL", "31 January 2027", "Upgrade, or move to Azure's Extended Support"],
                        ["Google Cloud SQL", "31 January 2027", "Extended Support from 1 February 2027, at an extra charge"],
                        ["Amazon RDS", "28 February 2027", "Extended Support from 1 March 2027, at an extra charge"],
                        ["Your own server", "Ended on 12 November 2026", "No more fixes from the PostgreSQL project"],
                    ]}
                />
                <p className="text-sm mt-4 mb-12 text-center" style={{ color: "var(--secondary-text)" }}>
                    Sources: <ExtLink href={VERSIONS}>PostgreSQL versioning policy</ExtLink>, <ExtLink href={AZURE}>Microsoft Azure</ExtLink>, <ExtLink href={GOOGLE}>Google Cloud SQL</ExtLink> and <ExtLink href={RDS}>Amazon RDS</ExtLink>, checked on 25 December 2026.
                </p>
                <SectionCta text="Not sure which version you have? We can tell you how to find it, or look it up with you." button="Ask us to check your version" />
            </Section>

            <UseCases
                heading={{
                    icon: Target,
                    badge: "Where it fits",
                    title: "What companies build",
                    highlight: "on PostgreSQL",
                    intro: "PostgreSQL suits systems where records depend on each other and a wrong number costs money. These are typical examples.",
                }}
                items={[
                    {
                        icon: Building2,
                        industry: "Software companies",
                        title: "SaaS products",
                        body: <>Many customers in one system, with <ExtLink href={`${DOCS}/ddl-rowsecurity.html`}>row-level rules</ExtLink> that decide which records each one can see. See <InLink href={`${WEB}/saas-development-services`}>SaaS development</InLink>.</>,
                        tile: "violet",
                    },
                    {
                        icon: ShoppingCart,
                        industry: "Online stores",
                        title: "Stock and orders",
                        body: <>One stock count for the website, the app and the warehouse, so the last item isn&apos;t sold twice. See <InLink href={`${WEB}/ecommerce-development-company`}>e-commerce development</InLink>.</>,
                        tile: "amber",
                    },
                    {
                        icon: Landmark,
                        industry: "Banking and fintech",
                        title: "Payments and ledgers",
                        body: <>Entries that must balance, with a history of changes for auditors, behind <InLink href={`${WEB}/fintech-solutions`}>fintech products</InLink>.</>,
                        tile: "blue",
                    },
                    {
                        icon: Map,
                        industry: "Property and travel",
                        title: "Search on a map",
                        body: <>&quot;Homes within 3 km of this school&quot; answered inside the database with PostGIS, for <InLink href={`${WEB}/real-estate-platforms`}>real estate platforms</InLink>.</>,
                        tile: "emerald",
                    },
                    {
                        icon: HeartPulse,
                        industry: "Healthcare",
                        title: "Appointments and records",
                        body: <>Doctors, patients and time slots that can&apos;t clash, with access set by role, in a <InLink href={`${WEB}/healthcare-portals`}>healthcare portal</InLink>.</>,
                        tile: "rose",
                    },
                    {
                        icon: FileSpreadsheet,
                        industry: "Any industry",
                        title: "Replacing the big spreadsheet",
                        body: "The Excel file that everyone edits, turned into one shared system with checks, a history and a daily backup.",
                        tile: "sky",
                    },
                ]}
            />

            <ProcessTimeline
                heading={{
                    icon: Route,
                    badge: "Our process",
                    title: "How we upgrade or move",
                    highlight: "a PostgreSQL database",
                    intro: "Cinute InfoMedia never tries an upgrade for the first time on your live data. We rehearse it on a copy, and the old database stays ready until the new one has proved itself. For a new app, we start at step two.",
                }}
                steps={[
                    {
                        icon: ScanSearch,
                        title: "Look at what you have",
                        what: "We note the version, size, add-ons, backups, slowest queries and every app that connects to the database.",
                        get: ["A one-page health report", "Risks in order of urgency", "The support date for your version"],
                        you: "Give us read-only access and tell us which apps use the database.",
                    },
                    {
                        icon: ClipboardList,
                        title: "Agree on the plan",
                        what: "We choose the target version and the method, list what might break in your app, and write down how to go back if something fails.",
                        get: ["A written plan with a way back", "A fixed list of changes", "A quote before work starts"],
                        you: "Approve the plan and tell us your quiet hours.",
                    },
                    {
                        icon: FolderSync,
                        title: "Rehearse on a copy",
                        what: "We run the whole upgrade on a copy of your database, time it, and test your app against the new version.",
                        get: ["The measured length of the pause", "A list of fixes for your app", "A tested restore from backup"],
                        you: "Try your daily tasks on the test copy.",
                    },
                    {
                        icon: DatabaseZap,
                        title: "Fix what the test found",
                        what: "We update queries, drivers and add-ons that don't work with the new version, and speed up the slowest screens at the same time.",
                        get: ["An app that passes on the new version", "Speed before and after", "Changes saved in your repository"],
                        you: "Confirm that the reports show the right numbers.",
                    },
                    {
                        icon: MoveRight,
                        title: "Switch at a quiet hour",
                        what: "We take a fresh backup, switch over, compare record counts and watch errors closely. The old database is kept until you say it can go.",
                        get: ["A checked switch-over", "Record counts compared", "A way back if you need it"],
                        you: "Be reachable while we switch, and check the first orders or bookings.",
                    },
                    {
                        icon: LifeBuoy,
                        title: "Keep it healthy",
                        what: "Small updates, backup tests and a look at the slowest queries become a routine, handled by your team or ours.",
                        get: ["A calendar of support dates", "Alerts for space and slow queries", "Notes your own team can follow"],
                        you: "Decide who looks after it next.",
                    },
                ]}
            />

            <Standards
                heading={{
                    icon: ListChecks,
                    badge: "For CTOs and security leads",
                    title: "The rules we follow",
                    highlight: "in every PostgreSQL database",
                    intro: "A new database works right away, and that makes it easy to skip the settings that matter later. These are the rules Cinute InfoMedia works to.",
                }}
                items={[
                    { icon: Lock, title: "Never open to the internet", body: "The database sits on a private network and accepts connections only from your apps and from named people, always encrypted." },
                    {
                        icon: KeyRound,
                        title: "Modern password protection",
                        body: <>We use SCRAM passwords. The older MD5 type is <ExtLink href={`${DOCS}/auth-password.html`}>deprecated and will be removed</ExtLink> from a future version, so we replace it where we find it.</>,
                    },
                    { icon: Users, title: "An app isn't an administrator", body: "Each app gets its own login with only the rights it needs. If one password leaks, the damage stays small." },
                    { icon: ArchiveRestore, title: "A backup counts once it's restored", body: "Copies are kept away from the database server, and we practice a restore and note how long it took." },
                    {
                        icon: Wrench,
                        title: "Small updates on time",
                        body: <>The PostgreSQL project considers <ExtLink href={VERSIONS}>installing small updates less risky</ExtLink> than staying on an old one. They need a short restart, not a big project.</>,
                    },
                    { icon: Gauge, title: "Measure before adding power", body: "We read the query plan and the usage statistics before anyone pays for a larger server." },
                ]}
            />

            <FitCheck
                heading={{
                    icon: Scale,
                    badge: "Is PostgreSQL right for you?",
                    title: "PostgreSQL or MySQL:",
                    highlight: "which one fits?",
                    intro: "Both are free to start with, well known and offered by the large cloud companies. PostgreSQL is our usual choice for custom business apps. MySQL is the simple choice for WordPress.",
                }}
                columns={[
                    {
                        title: "PostgreSQL fits when",
                        items: [
                            "You're building a custom app or a SaaS product",
                            "Reports join data from many tables",
                            "Strict rules must hold for every record",
                            "You need map search or AI search in one place",
                        ],
                    },
                    {
                        title: "MySQL fits when",
                        items: [
                            "Your site runs on WordPress",
                            "Your current MySQL system is healthy and supported",
                            "Your team knows MySQL and has no need to change",
                            "The software you bought asks for it",
                        ],
                    },
                ]}
                table={{
                    caption: "PostgreSQL compared with MySQL",
                    head: ["What you compare", "PostgreSQL", "MySQL"],
                    rows: [
                        ["Price of the software", "Free, one edition", "Free community edition, plus paid editions from Oracle"],
                        ["WordPress", "Not on WordPress's list of databases", "On the list, as is MariaDB"],
                        ["Changing the table structure", "Several changes can be undone together", "Each change is saved at once"],
                        ["Map search", "PostGIS, a free add-on", "Map data types built in"],
                        ["Who runs the project", "An independent community", "Oracle"],
                    ],
                }}
                note={{
                    title: "What PostgreSQL won't do for you",
                    body: (
                        <>
                            <p>
                                PostgreSQL won&apos;t fix a slow app by itself, and it doesn&apos;t send you backups or warnings until somebody sets them up. On your own server, updates are your job. On a cloud service, the host installs small updates, but the big version upgrade still needs a plan.
                            </p>
                            <p>
                                If you need the app as well as the database, see our <InLink href={`${WEB}/nodejs-backend`}>Node.js</InLink>, <InLink href={`${WEB}/python-django`}>Python and Django</InLink> or <InLink href={`${WEB}/laravel-php`}>Laravel development</InLink>. If the question is where to host it, start with <InLink href={`${WEB}/aws-development-services`}>cloud development on AWS</InLink>.
                            </p>
                        </>
                    ),
                }}
            />

            <PartnerChecklist
                heading={{
                    icon: SearchCheck,
                    badge: "Before you sign",
                    title: "How to choose a team",
                    highlight: "for your PostgreSQL database",
                    intro: "We haven't published a PostgreSQL case study yet, so use this list to compare any team, ours included.",
                }}
                questions={[
                    "Which version do we run, and when does its support end?",
                    "Will you rehearse the upgrade on a copy of our data?",
                    "How long will our app be paused, and how did you measure it?",
                    "What is the way back if the new version causes trouble?",
                    "When was our last backup restored, and how long did it take?",
                    "Who can log in to our database today?",
                ]}
                signsTitle="Signs of a healthy PostgreSQL database"
                signs={[
                    "The version still gets fixes, and small updates are installed",
                    "Backups are stored away from the database server",
                    "Somebody has restored a backup in the last few months",
                    "You know which five queries take the most time",
                    "No app logs in as the administrator",
                ]}
            />

            <CostFactors
                heading={{
                    title: "What PostgreSQL work",
                    highlight: "costs, and why",
                    intro: "The software is free, so you pay for our work and for the place where the database runs. These points move the price of the work up or down.",
                }}
                items={[
                    { icon: Database, title: "Size of the database", body: "More data takes longer to copy, test and compare, although a tidy large database can be easier than a messy small one." },
                    { icon: CalendarClock, title: "Age of the version", body: "The bigger the jump, the more release notes to read and the more of your app to test." },
                    { icon: Clock, title: "Pause you can accept", body: "Moving with almost no pause needs more preparation than closing for one evening." },
                    { icon: Server, title: "Apps that connect to it", body: "Every website, app and report that uses the database has to be tested on the new version." },
                    { icon: ChartColumn, title: "State of the data", body: "Duplicates, missing values and unclear columns have to be cleaned before a move." },
                    { icon: ShieldCheck, title: "Care after the work", body: "A one-time upgrade and monthly care are quoted separately. Somebody has to watch updates and backups either way." },
                ]}
                cta={{ text: "Tell us your version, the rough size and what the database is for, and we'll estimate the work.", button: "Get a PostgreSQL estimate" }}
            />

            <TechFaq title="PostgreSQL services: common questions" items={FAQS} />

            <TechCta
                badge="Free PostgreSQL check"
                title="Find out if your database"
                highlight="is safe to leave as it is"
                body="Send us your version and where it runs. We'll tell you when its support ends, what to check in your backups and what to fix first."
                primary="Get a free PostgreSQL check"
            />

            <p className="px-6 pb-10 text-center text-sm" style={{ backgroundColor: "var(--background)", color: "var(--secondary-text)" }}>
                Postgres and PostgreSQL are registered trademarks of the PostgreSQL Community Association of Canada. MySQL is a trademark of Oracle. This page is not sponsored or endorsed by either of them.
            </p>
        </main>
    );
}
