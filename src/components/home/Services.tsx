import React from "react";
import Link from "next/link";
import { SECTION, SectionHead, WRAP } from "@/components/redesign/Section";
import { ArrowRight, Check } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Web Design & Development",
      slug: "web-design-development",
      bullets: [
        <>
          <Link
            href="/services/web-design-development/business-corporate"
            className="rd-inline"
          >
            Business & corporate websites
          </Link>
        </>,
        <>
          <Link
            href="/services/web-design-development/saas-development-services"
            className="rd-inline"
          >
            Web applications & SaaS platforms
          </Link>
        </>,
        <>
          E-commerce ecosystems (
          <Link
            href="/services/web-design-development/shopify-development-services"
            className="rd-inline"
          >
            Shopify
          </Link>
          ,{" "}
          <Link
            href="/services/web-design-development/wordpress-development-services"
            className="rd-inline"
          >
            WooCommerce
          </Link>
          )
        </>,
        "Key Results: Sub-2s load times, sustained organic growth",
      ],
    },
    {
      title: "Mobile App Development",
      slug: "mobile-app-development",
      bullets: [
        <>
          Native{" "}
          <Link
            href="/services/mobile-app-development/ios-app-development-company"
            className="rd-inline"
          >
            iOS
          </Link>{" "}
          &{" "}
          <Link
            href="/services/mobile-app-development/android-app-development-company"
            className="rd-inline"
          >
            Android app development
          </Link>
        </>,
        <>
          Cross-platform (
          <Link
            href="/services/mobile-app-development/cross-platform-app-development-company"
            className="rd-inline"
          >
            React Native
          </Link>
          ,{" "}
          <Link
            href="/services/mobile-app-development/cross-platform-app-development-company"
            className="rd-inline"
          >
            Flutter
          </Link>
          )
        </>,
        <>
          <Link
            href="/services/mobile-app-development/enterprise-application-development-services"
            className="rd-inline"
          >
            Enterprise mobile applications
          </Link>
        </>,
        "Key Results: Faster time-to-market",
      ],
    },
    {
      title: "Social Media Marketing",
      slug: "social-media-marketing-services",
      bullets: [
        <>
          Platform-specific strategies (
          <Link
            href="/services/social-media-marketing-services/facebook-marketing-services"
            className="rd-inline"
          >
            Facebook
          </Link>
          ,{" "}
          <Link
            href="/services/social-media-marketing-services/instagram-marketing-services"
            className="rd-inline"
          >
            Instagram
          </Link>
          ,{" "}
          <Link
            href="/services/social-media-marketing-services/linkedin-marketing-services"
            className="rd-inline"
          >
            LinkedIn
          </Link>
          )
        </>,
        "Paid social media advertising",
        "Influencer marketing campaigns",
        "Key Results: Strong ROI on paid campaigns, higher engagement",
      ],
    },
    {
      title: "AI Workflows & Automations",
      slug: "ai-workflows-automations-services",
      bullets: [
        "Business process automation (BPA)",
        "Document processing & OCR",
        <>
          CRM/ERP integrations (
          <Link
            href="/services/ai-workflows-automations-services"
            className="rd-inline"
          >
            Salesforce, HubSpot
          </Link>
          )
        </>,
        "Key Results: significant hours saved monthly, significant cost reduction",
      ],
    },
    {
      title: "AI-Powered Chatbots",
      slug: "ai-chatbots-services",
      bullets: [
        "Custom AI chatbot development",
        "E-commerce sales & support bots",
        <>
          <Link
            href="/services/ai-chatbots-services"
            className="rd-inline"
          >
            WhatsApp & social media automation
          </Link>
        </>,
        "Key Results: Strong ROI, lower support costs",
      ],
    },
    {
      title: "Organic Growth & SEO",
      slug: "seo-services",
      bullets: [
        <>
          <Link
            href="/services/seo-services/technical-seo-services"
            className="rd-inline"
          >
            Technical SEO
          </Link>{" "}
          & site audits
        </>,
        <>
          <Link
            href="/services/seo-services/on-page-seo-services"
            className="rd-inline"
          >
            On-page
          </Link>{" "}
          &{" "}
          <Link
            href="/services/seo-services/link-building"
            className="rd-inline"
          >
            off-page optimization
          </Link>
        </>,
        <>
          <Link
            href="/services/seo-services/seo-content-writing-services"
            className="rd-inline"
          >
            Content strategy
          </Link>{" "}
          & marketing
        </>,
        "Key Results: Strong organic traffic growth, top rankings",
      ],
    },
    {
      title: "Performance Marketing",
      slug: "performance-marketing",
      bullets: [
        <>
          <Link
            href="/services/performance-marketing/google-ads"
            className="rd-inline"
          >
            Google Ads
          </Link>{" "}
          & PPC management
        </>,
        <>
          Paid social campaigns (
          <Link
            href="/services/performance-marketing/meta-ads"
            className="rd-inline"
          >
            Meta
          </Link>
          ,{" "}
          <Link
            href="/services/performance-marketing/linkedin-ads"
            className="rd-inline"
          >
            LinkedIn
          </Link>
          ,{" "}
          <Link
            href="/services/performance-marketing/tiktok-ads"
            className="rd-inline"
          >
            TikTok
          </Link>
          )
        </>,
        "Retargeting & remarketing strategies",
        "Key Results: Strong ROAS, precision targeting",
      ],
    },
    {
      title: "Brand Identity Design",
      slug: "brand-identity-design",
      bullets: [
        "Strategic logo design",
        "Brand style guide development",
        "Complete visual identity systems",
        "Key Results: Strong client retention, distinctive designs",
      ],
    },
  ];

  return (
    <section className={`${SECTION} border-y border-(--rd-line) bg-(--rd-surface)`}>
      <div className={WRAP}>
        <SectionHead
          label="Full-Stack Digital Presence Services"
          title="Comprehensive Web Development Services & Digital Marketing Solutions"
          intro="From corporate website development to enterprise mobile apps and AI-driven marketing, our professional web development company offers full-spectrum services designed to accelerate your digital transformation."
        />
        <div className="grid gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="flex flex-col rounded-lg border border-(--rd-line) bg-(--rd-bg) p-5 transition-colors hover:border-(--rd-brand-text) sm:p-6"
            >
              <h3 className="text-[1.375rem]">{service.title}</h3>
              <ul className="mt-4 grow space-y-2 text-[0.9375rem] text-(--rd-muted)">
                {service.bullets.map((bullet, i) =>
                  i === service.bullets.length - 1 ? (
                    <li key={i} className="pt-2 font-semibold text-(--rd-ink)">{bullet}</li>
                  ) : (
                    <li key={i} className="flex gap-2.5">
                      <Check size={18} aria-hidden="true" className="mt-[3px] shrink-0 text-(--rd-brand-text)" />
                      <span>{bullet}</span>
                    </li>
                  ),
                )}
              </ul>
              <div className="mt-5 flex items-center justify-between border-t border-(--rd-line) pt-3">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-(--rd-brand-text) underline-offset-4 hover:underline"
                >
                  Learn more <span className="sr-only">about {service.title}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center text-(--rd-muted) underline-offset-4 hover:text-(--rd-ink) hover:underline"
                >
                  Get quote <span className="sr-only">for {service.title}</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
