import {
    ArchiveRestore, BadgeCheck, Building2, CalendarClock, ChartColumn, Cloud, CloudUpload, Database, FileCode, Gauge,
    Globe, GraduationCap, HardDrive, HeartPulse, KeyRound, Landmark, LifeBuoy, ListChecks, Lock, MapPin, MoveRight,
    Receipt, Route, Scale, ScanSearch, SearchCheck, Server, ServerCog, ShieldCheck, ShoppingCart, Target, Trophy, Users,
} from "lucide-react";
import { ExtLink, InLink, Section, SectionCta, SectionHeader, techTheme } from "@/components/services/web-design-development/tech-page/ui";
import {
    Benefits, CostFactors, DataTable, FitCheck, PartnerChecklist, ProcessTimeline, Standards, TechCta, TechFaq, TechHero,
    UseCases, type FaqItem,
} from "@/components/services/web-design-development/tech-page/sections";
import { techSeo } from "@/components/services/web-design-development/tech-page/seo";

// Technology page 5 of 32. Angle: an AWS account the client owns, a bill they can predict, and
// nothing running past its support date. Facts checked on 21 Dec 2026 against aws.amazon.com and
// docs.aws.amazon.com. No case study is claimed because none is published for AWS.
//
// BRAND RULES (aws.amazon.com/trademark-guidelines, sections 7 and 13): without an AWS partner
// agreement, use the name in plain text only, no AWS logo, in the form "<our service> on AWS",
// and don't imply that AWS endorses us. The hero picture is our own drawing for this reason.
//
// DATED FACTS: review by February 2027, when standard support for PostgreSQL 14 on Amazon RDS
// ends, and again by May 2027 (Node.js 22 on Lambda). Dates appear in the table and the FAQ.
const WEB = "/services/web-design-development";
const DOCS = "https://docs.aws.amazon.com";
const AL2 = "https://aws.amazon.com/amazon-linux-2/faqs/";
const RDS_MYSQL = `${DOCS}/AmazonRDS/latest/UserGuide/MySQL.Concepts.VersionMgmt.html`;
const RDS_POSTGRES = `${DOCS}/AmazonRDS/latest/PostgreSQLReleaseNotes/postgresql-release-calendar.html`;
const LAMBDA = `${DOCS}/lambda/latest/dg/lambda-runtimes.html`;
const SHARED = "https://aws.amazon.com/compliance/shared-responsibility-model/";

// Shown in the FAQ section and sent as FAQPage JSON-LD, so both always match. Plain strings
// only. No question may repeat another page's FAQ.
const FAQS: FaqItem[] = [
    {
        question: "How much does it cost to run a website on AWS?",
        answer:
            "There are two costs: the monthly AWS bill, which you pay to Amazon, and our work, which we quote separately. The AWS bill depends on server size, database size, storage and visitor traffic. We estimate it before we build anything, then set an alert that emails you if spending heads past the agreed amount.",
    },
    {
        question: "Who owns the AWS account, you or us?",
        answer:
            "You do. The account is opened in your company's name, with your email address and your payment card. We work through our own logins with limited rights, and you can remove them at any time without affecting the website.",
    },
    {
        question: "Will our website go down while it moves to AWS?",
        answer:
            "Most of the move happens while the old site keeps running. We build and test a full copy on AWS first, then switch the domain over at a quiet hour that you choose. Some systems need a short pause while the last data is copied, and we tell you how long before the date is fixed.",
    },
    {
        question: "Is Amazon Linux 2 still safe to use?",
        answer:
            "Not for long-term use. Amazon ended support for Amazon Linux 2 on 30 June 2026, so servers that run it no longer get standard security updates. Amazon recommends moving to Amazon Linux 2023, which it supports until June 2029.",
    },
    {
        question: "Why did our Amazon RDS database bill go up?",
        answer:
            "One common reason is an old database version. When standard support ends, Amazon can keep the database running under RDS Extended Support, which costs extra every month. For MySQL 8.0 those charges began on 1 August 2026, and they stop once the database is upgraded to a supported version.",
    },
    {
        question: "Can our data stay in India on AWS?",
        answer:
            "Yes. AWS has two regions in India, Mumbai and Hyderabad, and you choose the region where servers, databases and files are kept. Backups and outside tools need checking as well, because either can store copies somewhere else.",
    },
    {
        question: "Can we leave AWS later if we change our mind?",
        answer:
            "Yes. We prefer common tools such as Linux, PostgreSQL and MySQL, which run on other hosts too. Amazon also offers eligible customers free data transfer when they move all of their data off AWS, but you need to request it from AWS Support first.",
    },
    {
        question: "Do you look after the servers after launch?",
        answer:
            "Yes, if you want us to. We can handle updates, backups, alerts and a regular review of the bill, or hand everything to your own team with written notes and a walkthrough. The account stays yours either way.",
    },
];

const { metadata: pageMetadata, schema } = techSeo({
    slug: "aws-development-services",
    name: "AWS",
    title: "Cloud Development & Migration Services on AWS | Cinute",
    description:
        "Cloud development and migration services on AWS, in an account you own. Get a free check for unsupported servers, old databases and wasted spend.",
    service: {
        name: "Cloud Development and Migration Services on AWS",
        description: "Building, moving and maintaining websites and business applications on Amazon Web Services, in an account the client owns.",
        serviceType: "Cloud Development, Migration and Maintenance",
        offer: "Free AWS account check",
    },
    faqs: FAQS,
    published: "2026-12-21",
    updated: "2026-12-25",
});

export const metadata = pageMetadata;

// Burnt orange: white text reaches 5:1 on both shades. Headings use the text colour, because the
// gradient looks dim on the dark theme.
const THEME = techTheme({ hex: "#EA7A17", gradient: ["#B45309", "#C2410C"], accentText: "--accent-orange-text", solidHeadings: true });

export default function AwsDevelopmentPage() {
    return (
        <main className="min-h-screen" style={THEME}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            <TechHero
                name="AWS"
                badge={{ icon: Cloud, label: "Cloud development on AWS" }}
                title="Cloud Development and Migration Services on AWS,"
                highlight="in an Account You Own"
                answer="Cinute InfoMedia builds, moves and maintains websites and business apps on AWS (Amazon Web Services) for companies in the US, UK, India, Australia and the UAE. We work from Mira Road, Mumbai, inside an account that belongs to you, with spending alerts, tested backups and a calendar of support dates."
                primary="Get a free AWS account check"
                note="Free and no obligation. Tell us what you run on AWS, or where your site is hosted today, and we'll reply with what to look at first."
                logo="/images/services/cloud-account-hero.svg"
                logoAlt="Cloud above a server and a database"
                cards={[
                    { icon: Receipt, title: "A bill you can predict", note: "Alerts before you overspend" },
                    { icon: KeyRound, title: "Your account, your keys", note: "Remove our access at any time" },
                ]}
                tools={{ label: "Often used in a project on AWS", items: ["Amazon EC2", "Amazon RDS", "Amazon S3", "Amazon CloudFront", "AWS Lambda", "Amazon CloudWatch", "AWS Budgets"] }}
            />

            <Benefits
                heading={{
                    icon: Trophy,
                    badge: "Why AWS",
                    title: "What a business gains",
                    highlight: "from running on AWS",
                    intro: "AWS rents out servers, databases and storage by use. You get the same building blocks as a large company without buying hardware, as long as somebody keeps the set-up tidy.",
                }}
                items={[
                    {
                        icon: Gauge,
                        title: "Capacity that follows demand",
                        body: "Servers can be added for a sale or a product launch and removed afterwards. You don't pay all year for the busiest week, and the site doesn't slow down when that week arrives.",
                        who: "Owner and marketing lead",
                        tile: "amber",
                    },
                    {
                        icon: MapPin,
                        title: "You choose where data is kept",
                        body: (
                            <>
                                The <ExtLink href={`${DOCS}/global-infrastructure/latest/regions/aws-regions.html`}>AWS region list</ExtLink> includes Mumbai, Hyderabad, London, Sydney and North Virginia. Hosting close to customers shortens loading times, and keeping data in one country is easier to explain in an audit.
                            </>
                        ),
                        who: "Compliance lead and CTO",
                        tile: "sky",
                    },
                    {
                        icon: ArchiveRestore,
                        title: "Backups you can go back to",
                        body: (
                            <>
                                Amazon&apos;s managed databases can keep <ExtLink href={`${DOCS}/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html`}>automatic backups for up to 35 days</ExtLink>. The default can be as short as one day, so we set the period on purpose and practise a restore.
                            </>
                        ),
                        who: "Operations manager",
                        tile: "emerald",
                    },
                    {
                        icon: ChartColumn,
                        title: "Every cost can be traced",
                        body: (
                            <>
                                Spending can be split by project, and <ExtLink href={`${DOCS}/cost-management/latest/userguide/budgets-managing-costs.html`}>AWS Budgets</ExtLink> can warn you about the real total and the forecast. A surprise is caught during the month and not on the invoice.
                            </>
                        ),
                        who: "Finance lead",
                        tile: "violet",
                    },
                ]}
            />

            <Section>
                <SectionHeader
                    icon={CalendarClock}
                    badge="Support check"
                    title="Is anything in your AWS account"
                    highlight="past its support date?"
                    intro="Servers and databases on AWS have support dates, just like software on a laptop. Two common ones passed in 2026: Amazon Linux 2 on 30 June, and MySQL 8.0 on Amazon RDS on 31 July."
                />
                <DataTable
                    caption="Support dates for common parts of an AWS account, checked in December 2026"
                    head={["What you may be running", "Status today", "Support date", "What we suggest"]}
                    rows={[
                        ["Amazon Linux 2 servers", "Support has ended, so no standard security updates", "Ended 30 June 2026", "Move to Amazon Linux 2023"],
                        ["MySQL 8.0 on Amazon RDS", "Extended Support only, at an extra charge", "Standard support ended 31 July 2026", "Upgrade to MySQL 8.4"],
                        ["PostgreSQL 13 on Amazon RDS", "Extended Support only, at an extra charge", "Standard support ended 28 February 2026", "Upgrade to a supported version"],
                        ["PostgreSQL 14 on Amazon RDS", "Still in standard support, but not for long", "Standard support ends 28 February 2027", "Plan the upgrade now"],
                        ["Node.js 22 functions on AWS Lambda", "Supported", "30 May 2027, as planned by Amazon", "Move to Node.js 24 before then"],
                    ]}
                />
                <p className="text-sm mt-4 mb-12 text-center" style={{ color: "var(--secondary-text)" }}>
                    Sources: <ExtLink href={AL2}>Amazon Linux 2 FAQs</ExtLink>, <ExtLink href={RDS_MYSQL}>MySQL</ExtLink> and <ExtLink href={RDS_POSTGRES}>PostgreSQL versions on Amazon RDS</ExtLink>, and <ExtLink href={LAMBDA}>Lambda runtimes</ExtLink>, checked on 21 December 2026.
                </p>
                <SectionCta text="Not sure what you're running? We can make the list for you with read-only access." button="Ask us to check your account" />
            </Section>

            <UseCases
                heading={{
                    icon: Target,
                    badge: "Where it fits",
                    title: "What makes sense",
                    highlight: "to run on AWS",
                    intro: "AWS makes sense when a website or app earns money, holds customer data or has busy and quiet periods. These are typical starting points.",
                }}
                items={[
                    {
                        icon: ShoppingCart,
                        industry: "Online stores",
                        title: "Shops with busy seasons",
                        body: <>Extra servers for festival sales, images served from a location near the buyer, and a database that keeps up at checkout. See our <InLink href={`${WEB}/ecommerce-development-company`}>e-commerce development</InLink>.</>,
                        tile: "amber",
                    },
                    {
                        icon: Building2,
                        industry: "Software companies",
                        title: "SaaS products",
                        body: <>Separate test and live environments, releases that can be undone, and costs split by customer or feature for <InLink href={`${WEB}/saas-development-services`}>SaaS platforms</InLink>.</>,
                        tile: "violet",
                    },
                    {
                        icon: Landmark,
                        industry: "Banking and fintech",
                        title: "Systems that face audits",
                        body: <>Private networks, encrypted storage and a record of who changed what, for <InLink href={`${WEB}/fintech-solutions`}>fintech products</InLink>.</>,
                        tile: "blue",
                    },
                    {
                        icon: HeartPulse,
                        industry: "Healthcare",
                        title: "Portals with private records",
                        body: <>Patient files kept in the region you choose, with access limited by role, behind a <InLink href={`${WEB}/healthcare-portals`}>healthcare portal</InLink>.</>,
                        tile: "rose",
                    },
                    {
                        icon: GraduationCap,
                        industry: "Education",
                        title: "Courses and exam days",
                        body: <>Video lessons and online tests where thousands of students may sign in within the same few minutes. See <InLink href={`${WEB}/edtech-lms`}>EdTech and LMS development</InLink>.</>,
                        tile: "emerald",
                    },
                    {
                        icon: HardDrive,
                        industry: "Any industry",
                        title: "Leaving an office server",
                        body: "A business system that still runs on a machine in the back room, moved to AWS with backups, updates and secure remote access.",
                        tile: "sky",
                    },
                ]}
            />

            <ProcessTimeline
                heading={{
                    icon: Route,
                    badge: "Our process",
                    title: "How we move a system",
                    highlight: "to AWS without a scare",
                    intro: "Cinute InfoMedia moves one system at a time and keeps the old one running until the new one has been tested. If your site is already on AWS, we start with the same check and skip the move.",
                }}
                steps={[
                    {
                        icon: ScanSearch,
                        title: "List what is running",
                        what: "We write down every server, database, domain, scheduled job and outside service, along with its version and its support date.",
                        get: ["One list of everything in use", "Items that are out of support", "Items nobody needs any more"],
                        you: "Give us read-only access and an hour with the person who knows the system best.",
                    },
                    {
                        icon: Receipt,
                        title: "Agree the plan and the bill",
                        what: "For each part we decide whether to move it as it is, improve it, replace it or switch it off. You see an estimate of the monthly AWS bill before anything is built.",
                        get: ["A decision for every item", "A monthly bill estimate", "The order of work"],
                        you: "Approve the plan and the spending limit.",
                    },
                    {
                        icon: KeyRound,
                        title: "Set up your account safely",
                        what: "The account is opened in your company's name. We protect the main login, create separate logins for people, and turn on activity records and spending alerts.",
                        get: ["An account in your name", "Two-step login for everyone", "Spending alerts by email"],
                        you: "Keep the main login and the payment details on your side.",
                    },
                    {
                        icon: CloudUpload,
                        title: "Build and test a copy",
                        what: "We build the new set-up from code, copy the data across and test the whole system on AWS while your customers keep using the old one.",
                        get: ["A working copy on a test address", "Speed compared with the old host", "A tested restore from backup"],
                        you: "Try your daily tasks on the copy and tell us what looks wrong.",
                    },
                    {
                        icon: MoveRight,
                        title: "Switch over at a quiet hour",
                        what: "We copy the latest data, point the domain at AWS and watch errors and speed closely. The old system stays ready until you are happy with the new one.",
                        get: ["A written switch-over plan", "A way back if something fails", "Close watching after launch"],
                        you: "Choose the quiet hour and be reachable while we switch.",
                    },
                    {
                        icon: LifeBuoy,
                        title: "Review the bill and the dates",
                        what: "After the first full month we compare the bill with the estimate, remove what isn't used and leave a calendar of the support dates ahead.",
                        get: ["Estimate compared with the real bill", "A support-date calendar", "Notes for your own team"],
                        you: "Decide who looks after it next: your team or ours.",
                    },
                ]}
            />

            <Standards
                heading={{
                    icon: ListChecks,
                    badge: "For CTOs and security leads",
                    title: "The rules we follow",
                    highlight: "in every AWS account",
                    intro: "AWS gives you the tools, but it doesn't switch all of them on or check how you use them. These are the rules Cinute InfoMedia works to.",
                }}
                items={[
                    {
                        icon: KeyRound,
                        title: "The main login is locked away",
                        body: <>Nobody uses the root user for daily work, and it has two-step login and no access keys, as the <ExtLink href={`${DOCS}/IAM/latest/UserGuide/root-user-best-practices.html`}>AWS root user guide</ExtLink> recommends.</>,
                    },
                    { icon: Users, title: "Each person gets only what they need", body: "Everyone has their own login with limited rights. When someone leaves, one login is removed and no shared password has to change." },
                    { icon: Lock, title: "Databases and files stay private", body: "Databases sit on a private network, and file storage blocks public access unless a file is meant for the website. Data is encrypted when it's stored and when it's sent." },
                    { icon: FileCode, title: "The set-up is written as code", body: "Servers and settings are described in files in your repository. The whole set-up can be reviewed, repeated and rebuilt without guesswork." },
                    { icon: ArchiveRestore, title: "A backup counts once it's restored", body: "We restore a backup before launch and note how long it took, so you know what a bad day would look like." },
                    { icon: Receipt, title: "Nothing runs without an owner", body: "Every server and database carries a project name. Anything without one is questioned, because forgotten test servers are an easy way to waste money." },
                ]}
            />

            <FitCheck
                heading={{
                    icon: Scale,
                    badge: "Is AWS right for you?",
                    title: "When AWS is worth it,",
                    highlight: "and when it's too much",
                    intro: "AWS is worth it when you need control, room to grow or a say in where data is kept. A small company website with steady traffic is usually cheaper and simpler on managed hosting.",
                }}
                columns={[
                    {
                        title: "AWS fits when",
                        items: [
                            "Traffic rises and falls through the year",
                            "You run a custom app and not only a website",
                            "Customers or auditors ask where data is stored",
                            "Several systems need to share one private network",
                        ],
                    },
                    {
                        title: "Simpler hosting fits when",
                        items: [
                            "The site is a few pages that rarely change",
                            "One WordPress site is all you run",
                            "Nobody will look after servers after launch",
                            "A fixed monthly price matters more than control",
                        ],
                    },
                ]}
                table={{
                    caption: "AWS compared with managed web hosting",
                    head: ["What you compare", "AWS", "Managed web hosting"],
                    rows: [
                        ["Monthly price", "Based on use, so it needs watching", "Usually a fixed plan"],
                        ["Who updates the server", "You or your partner, for most servers", "Usually the hosting company"],
                        ["Handling a sudden rush", "Can add capacity automatically if set up to", "Limited by the plan you bought"],
                        ["Choice of software", "Almost anything", "What the host supports"],
                        ["Skill needed", "Someone who knows AWS", "Little or none"],
                    ],
                }}
                note={{
                    title: "What AWS won't do for you",
                    body: (
                        <>
                            <p>
                                AWS secures its buildings, hardware and network. Under its <ExtLink href={SHARED}>shared responsibility model</ExtLink>, updating your servers, setting up firewalls and controlling access are your job. Hosting on AWS doesn&apos;t make an app secure or compliant by itself.
                            </p>
                            <p>
                                If you mainly need a website, compare our <InLink href={`${WEB}/wordpress-development-services`}>WordPress</InLink> and <InLink href={`${WEB}/nextjs-development-services`}>Next.js development services</InLink> first. If you need the app as well as the hosting, see <InLink href={`${WEB}/nodejs-backend`}>Node.js back-end development</InLink>.
                            </p>
                        </>
                    ),
                }}
            />

            <PartnerChecklist
                heading={{
                    icon: SearchCheck,
                    badge: "Before you sign",
                    title: "How to choose a company",
                    highlight: "to manage your AWS account",
                    intro: "We haven't published an AWS case study yet, so use this list to compare any team, ours included.",
                }}
                questions={[
                    "Will the AWS account be in our company's name from the first day?",
                    "What will the monthly bill be, and who is told if it goes over?",
                    "Which of our servers and databases are close to their support date?",
                    "When did you last restore a backup, and how long did it take?",
                    "Who can log in to our account, and how is that access removed?",
                    "If we part ways, what do we need to keep everything running?",
                ]}
                signsTitle="Signs of a healthy AWS account"
                signs={[
                    "The root user has two-step login and is almost never used",
                    "You can name the owner of every server on the bill",
                    "Spending alerts reach someone who reads them",
                    "No server or database is past its support date",
                    "A backup has been restored in the last few months",
                ]}
            />

            <CostFactors
                heading={{
                    title: "What a project on AWS",
                    highlight: "costs, and why",
                    intro: "You pay for two things: our work, and the monthly bill from Amazon. The first depends on how many systems move and how old they are. The second depends on what runs, how large it is and how long it stays on.",
                }}
                items={[
                    { icon: Server, title: "Systems to move", body: "Every app, database and scheduled job has to be copied, tested and switched over." },
                    { icon: Database, title: "Database size and age", body: <>Large or old databases take longer to copy, and an <InLink href={`${WEB}/postgresql-development-services`}>old version may need an upgrade</InLink> on the way.</> },
                    { icon: BadgeCheck, title: "Pause you can accept", body: "Moving with almost no pause takes more preparation than closing for one evening." },
                    { icon: ServerCog, title: "Servers that are always on", body: "Size and running hours drive the bill. Test servers can be switched off at night." },
                    { icon: Globe, title: "Data sent to visitors", body: "AWS includes 100 GB of transfer to the internet each month. Video and large downloads can go well past that." },
                    { icon: ShieldCheck, title: "Audit and security needs", body: "Longer activity records, extra environments and formal reviews add work and storage." },
                ]}
                cta={{ text: "Tell us where your system runs today, and we'll estimate both the work and the monthly bill.", button: "Get an estimate for AWS" }}
            />

            <TechFaq title="Cloud services on AWS: common questions" items={FAQS} />

            <TechCta
                badge="Free AWS account check"
                title="Find out what your AWS account"
                highlight="is really running"
                body="Send us a short description, or give us read-only access. We'll tell you what is out of support, what looks wasteful and what to fix first."
                primary="Get a free AWS account check"
            />

            <p className="px-6 pb-10 text-center text-sm" style={{ backgroundColor: "var(--background)", color: "var(--secondary-text)" }}>
                Amazon Web Services and AWS are trademarks of Amazon.com, Inc. or its affiliates. This page is not sponsored or endorsed by AWS.
            </p>
        </main>
    );
}
