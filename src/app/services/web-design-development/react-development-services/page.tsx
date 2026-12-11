import Hero, { LAST_UPDATED_ISO } from "@/components/services/web-design-development/react-development-services/Hero";
import WhyReact from "@/components/services/web-design-development/react-development-services/WhyReact";
import WhenToUse from "@/components/services/web-design-development/react-development-services/WhenToUse";
import UseCases from "@/components/services/web-design-development/react-development-services/UseCases";
import Process from "@/components/services/web-design-development/react-development-services/Process";
import QualityStandards from "@/components/services/web-design-development/react-development-services/QualityStandards";
import CostFactors from "@/components/services/web-design-development/react-development-services/CostFactors";
import Proof from "@/components/services/web-design-development/react-development-services/Proof";
import FAQ from "@/components/services/web-design-development/react-development-services/FAQ";
import CTA from "@/components/services/web-design-development/react-development-services/CTA";
import { REACT_FAQS } from "@/components/services/web-design-development/react-development-services/faqData";
import { getPageMetadata } from "@/lib/metadata";
import {
    generateGraphSchema,
    generateWebSiteSchema,
    generateWebPageSchema,
    generateBreadcrumbSchema,
    generateServiceSchema,
    generateFAQSchema,
} from "@/lib/schema";

// Pilot page of the tech-stack cluster (master prompt, 11 Dec 2026). Every claim on it is
// sourced (react.dev, web.dev, src/data/portfolio.ts) or a named process step; no stats.
const URL_PATH = "/services/web-design-development/react-development-services";
const SITE = "https://www.cinuteinfomedia.com";
const TITLE = "React Development Company & Services | Cinute InfoMedia";
const DESCRIPTION =
    "A React development company that tells you when plain React fits and when Next.js is better. Dashboards, portals and migrations. Get a free project review.";

export const metadata = getPageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    url: URL_PATH,
    image: "/og-images/react-development-services.webp",
});

const schema = generateGraphSchema(
    generateWebSiteSchema(),
    generateWebPageSchema({
        name: TITLE,
        description: DESCRIPTION,
        urlPath: URL_PATH,
        datePublished: LAST_UPDATED_ISO,
        dateModified: LAST_UPDATED_ISO,
        aboutId: `${SITE}${URL_PATH}/#service`,
        mainEntityId: `${SITE}${URL_PATH}/#service`,
        breadcrumbId: `${SITE}${URL_PATH}/#breadcrumb`,
    }),
    generateBreadcrumbSchema(
        [
            { name: "Home", url: "/" },
            { name: "Services", url: "/services" },
            { name: "Web Design and Development", url: "/services/web-design-development" },
            { name: "React", url: URL_PATH },
        ],
        `${SITE}${URL_PATH}/#breadcrumb`
    ),
    generateServiceSchema({
        name: "React Development Services",
        description:
            "React web apps, dashboards and customer portals, built with plain React or Next.js depending on whether public pages need search visibility.",
        urlPath: URL_PATH,
        serviceType: "React Web Application Development",
        areaServed: ["US", "GB", "IN", "AU", "AE"],
        offer: { url: "/contact", description: "Free React project review" },
    }),
    generateFAQSchema(REACT_FAQS, `${SITE}${URL_PATH}/#faq`)
);

export default function ReactDevelopmentPage() {
    return (
        <main className="min-h-screen" style={{ "--page-selection-bg": "#087EA4" } as React.CSSProperties}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <Hero />
            <WhyReact />
            <WhenToUse />
            <UseCases />
            <Process />
            <QualityStandards />
            <CostFactors />
            <Proof />
            <FAQ />
            <CTA />
        </main>
    );
}
