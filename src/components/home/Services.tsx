import React from "react";
import Link from "next/link";
import { SECTION, SectionHead, WRAP } from "@/components/redesign/Section";
import { ArrowRight, Plus } from "lucide-react";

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

  // Native details with a shared name: one service is open at a time, and all
  // text stays in the served HTML.
  return (
    <section className={`${SECTION} bg-(--rd-surface)`}>
      <div className={WRAP}>
        <SectionHead
          label="Full-Stack Digital Presence Services"
          title="Comprehensive Web Development Services & Digital Marketing Solutions"
          intro="From corporate website development to enterprise mobile apps and AI-driven marketing, our professional web development company offers full-spectrum services designed to accelerate your digital transformation."
        />
        <div className="border-t border-(--rd-line)">
          {services.map((service, index) => (
            <details key={service.title} name="home-services" open={index === 0} className="rd-service rd-block group">
              <summary className="flex list-none items-center justify-between gap-5 px-3 py-4 sm:px-6 md:py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[1.5rem] sm:text-[2.25rem] lg:text-[3rem]">{service.title}</h3>
                <Plus aria-hidden="true" className="size-8 shrink-0 transition-transform duration-200 group-open:rotate-45 sm:size-10" />
              </summary>
              <div className="px-3 pb-7 sm:px-6 md:pb-9">
                <ul className="grid gap-x-8 gap-y-4 border-t border-current/30 pt-5 sm:grid-cols-2 lg:grid-cols-4">
                  {service.bullets.map((bullet, i) => (
                    <li key={i} className={i === service.bullets.length - 1 ? "font-semibold" : ""}>{bullet}</li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link href={`/services/${service.slug}`} className="rd-btn rd-btn-brand">
                    <span>
                      Learn more<span className="sr-only"> about {service.title}</span>
                    </span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                  <Link href="/contact" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                    Get quote <span className="sr-only">for {service.title}</span>
                  </Link>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
