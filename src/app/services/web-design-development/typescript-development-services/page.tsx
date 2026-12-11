import Hero, { LAST_UPDATED_ISO } from "@/components/services/web-design-development/typescript-development-services/Hero";
import WhyTypeScript from "@/components/services/web-design-development/typescript-development-services/WhyTypeScript";
import WhenToUse from "@/components/services/web-design-development/typescript-development-services/WhenToUse";
import UseCases from "@/components/services/web-design-development/typescript-development-services/UseCases";
import MigrationProcess from "@/components/services/web-design-development/typescript-development-services/MigrationProcess";
import TypeSafetyStandards from "@/components/services/web-design-development/typescript-development-services/TypeSafetyStandards";
import CostFactors from "@/components/services/web-design-development/typescript-development-services/CostFactors";
import PartnerChecklist from "@/components/services/web-design-development/typescript-development-services/PartnerChecklist";
import FAQ from "@/components/services/web-design-development/typescript-development-services/FAQ";
import CTA from "@/components/services/web-design-development/typescript-development-services/CTA";
import { TS_FAQS } from "@/components/services/web-design-development/typescript-development-services/faqData";
import { getPageMetadata } from "@/lib/metadata";
import {
    generateGraphSchema,
    generateWebSiteSchema,
    generateWebPageSchema,
    generateBreadcrumbSchema,
    generateServiceSchema,
    generateFAQSchema,
} from "@/lib/schema";

// Second page of the tech-stack cluster (master prompt, 11 Dec 2026). Angle: the cost of
// runtime bugs and a staged JavaScript-to-TypeScript migration. Facts from typescriptlang.org
// and nodejs.org; no case study is claimed because none is published for TypeScript.
const URL_PATH = "/services/web-design-development/typescript-development-services";
const SITE = "https://www.cinuteinfomedia.com";
const TITLE = "TypeScript Development Services & JS Migration | Cinute";
const DESCRIPTION =
    "TypeScript development services and safe JavaScript to TypeScript migration. Catch bugs in the editor, not in production. Get a free code review.";

export const metadata = getPageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    url: URL_PATH,
    image: "/og-images/typescript-development-services.webp",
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
            { name: "TypeScript", url: URL_PATH },
        ],
        `${SITE}${URL_PATH}/#breadcrumb`
    ),
    generateServiceSchema({
        name: "TypeScript Development Services",
        description:
            "TypeScript web apps and APIs, and staged migration of existing JavaScript codebases to TypeScript with type-checking in CI.",
        urlPath: URL_PATH,
        serviceType: "TypeScript Development and JavaScript Migration",
        areaServed: ["US", "GB", "IN", "AU", "AE"],
        offer: { url: "/contact", description: "Free TypeScript code review" },
    }),
    generateFAQSchema(TS_FAQS, `${SITE}${URL_PATH}/#faq`)
);

export default function TypeScriptDevelopmentPage() {
    return (
        <main className="min-h-screen" style={{ "--page-selection-bg": "#3178C6" } as React.CSSProperties}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <Hero />
            <WhyTypeScript />
            <WhenToUse />
            <UseCases />
            <MigrationProcess />
            <TypeSafetyStandards />
            <CostFactors />
            <PartnerChecklist />
            <FAQ />
            <CTA />
        </main>
    );
}
