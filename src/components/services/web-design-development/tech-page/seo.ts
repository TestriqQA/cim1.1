import { getPageMetadata } from "@/lib/metadata";
import {
    generateGraphSchema,
    generateWebSiteSchema,
    generateWebPageSchema,
    generateBreadcrumbSchema,
    generateServiceSchema,
    generateFAQSchema,
} from "@/lib/schema";
import type { FaqItem } from "./sections";

const SITE = "https://www.cinuteinfomedia.com";
const HUB = "/services/web-design-development";

export type TechSeo = {
    /** Folder name under /services/web-design-development; also the share image's file name. */
    slug: string;
    /** Technology name, used as the last breadcrumb. */
    name: string;
    title: string;
    description: string;
    service: { name: string; description: string; serviceType: string; offer: string };
    faqs: FaqItem[];
    /** Both YYYY-MM-DD: the day the page went live, and the last change to its content. */
    published: string;
    updated: string;
};

/** Metadata and JSON-LD (WebSite, WebPage, BreadcrumbList, Service, FAQPage) for a technology page. */
export function techSeo({ slug, name, title, description, service, faqs, published, updated }: TechSeo) {
    const path = `${HUB}/${slug}`;
    const id = (anchor: string) => `${SITE}${path}/#${anchor}`;

    return {
        metadata: getPageMetadata({ title, description, url: path, image: `/og-images/${slug}.webp` }),
        schema: generateGraphSchema(
            generateWebSiteSchema(),
            generateWebPageSchema({
                name: title,
                description,
                urlPath: path,
                datePublished: published,
                dateModified: updated,
                aboutId: id("service"),
                mainEntityId: id("service"),
                breadcrumbId: id("breadcrumb"),
            }),
            generateBreadcrumbSchema(
                [
                    { name: "Home", url: "/" },
                    { name: "Services", url: "/services" },
                    { name: "Web Design and Development", url: HUB },
                    { name, url: path },
                ],
                id("breadcrumb")
            ),
            generateServiceSchema({
                name: service.name,
                description: service.description,
                urlPath: path,
                serviceType: service.serviceType,
                areaServed: ["US", "GB", "IN", "AU", "AE"],
                offer: { url: "/contact", description: service.offer },
            }),
            generateFAQSchema(faqs, id("faq"))
        ),
    };
}
