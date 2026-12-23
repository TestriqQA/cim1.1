import React from "react";
import Link from "next/link";
import { SECTION, SectionHead, WRAP } from "@/components/redesign/Section";

const SEO = "/services/seo-services";
const ADS = "/services/performance-marketing";
const SOCIAL = "/services/social-media-marketing-services";
const CHATBOTS = "/services/ai-chatbots-services";
const WORKFLOWS = "/services/ai-workflows-automations-services";

const link = (href: string, text: string) => (
  <Link href={href} className="rd-inline">
    {text}
  </Link>
);

interface GrowthService {
  title: string;
  href: string;
  bullets: React.ReactNode[];
}

const marketing: GrowthService[] = [
  {
    title: "Organic Growth & SEO",
    href: SEO,
    bullets: [
      <>{link(`${SEO}/technical-seo-services`, "Technical SEO")} & site audits</>,
      <>
        {link(`${SEO}/on-page-seo-services`, "On-page")} & {link(`${SEO}/link-building`, "off-page optimization")}
      </>,
      <>{link(`${SEO}/seo-content-writing-services`, "Content strategy")} & marketing</>,
      "Key Results: Strong organic traffic growth, top rankings",
    ],
  },
  {
    title: "Performance Marketing",
    href: ADS,
    bullets: [
      <>{link(`${ADS}/google-ads`, "Google Ads")} & PPC management</>,
      <>
        Paid social campaigns ({link(`${ADS}/meta-ads`, "Meta")}, {link(`${ADS}/linkedin-ads`, "LinkedIn")},{" "}
        {link(`${ADS}/tiktok-ads`, "TikTok")})
      </>,
      "Retargeting & remarketing strategies",
      "Key Results: Strong ROAS, precision targeting",
    ],
  },
  {
    title: "Social Media Marketing",
    href: SOCIAL,
    bullets: [
      <>
        Platform-specific strategies ({link(`${SOCIAL}/facebook-marketing-services`, "Facebook")},{" "}
        {link(`${SOCIAL}/instagram-marketing-services`, "Instagram")},{" "}
        {link(`${SOCIAL}/linkedin-marketing-services`, "LinkedIn")})
      </>,
      "Paid social media advertising",
      "Influencer marketing campaigns",
      "Key Results: Strong ROI on paid campaigns, higher engagement",
    ],
  },
  {
    title: "Brand Identity Design",
    href: "/services/brand-identity-design",
    bullets: [
      "Strategic logo design",
      "Brand style guide development",
      "Complete visual identity systems",
      "Key Results: Strong client retention, distinctive designs",
    ],
  },
];

const ai: GrowthService[] = [
  {
    title: "AI Workflows & Automations",
    href: WORKFLOWS,
    bullets: [
      "Business process automation (BPA)",
      "Document processing & OCR",
      <>CRM/ERP integrations ({link(WORKFLOWS, "Salesforce, HubSpot")})</>,
      "Key Results: significant hours saved monthly, significant cost reduction",
    ],
  },
  {
    title: "AI-Powered Chatbots",
    href: CHATBOTS,
    bullets: [
      "Custom AI chatbot development",
      "E-commerce sales & support bots",
      link(CHATBOTS, "WhatsApp & social media automation"),
      "Key Results: Strong ROI, lower support costs",
    ],
  },
];

function Card({ title, href, bullets }: GrowthService) {
  return (
    <div className="flex flex-col border-t border-(--rd-line) pt-5 pb-7">
      <h3 className="text-[1.375rem]">
        <Link href={href} className="underline-offset-4 hover:underline">
          {title}
        </Link>
      </h3>
      <ul className="mt-3 grid gap-1.5 text-[0.9375rem] text-(--rd-muted)">
        {bullets.map((bullet, i) => (
          <li key={i} className={i === bullets.length - 1 ? "mt-1 font-semibold text-(--rd-ink)" : ""}>
            {bullet}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-x-6 pt-3 text-[0.9375rem]">
        <Link href={href} className="rd-link inline-flex min-h-11 items-center">
          <span>
            Learn more<span className="sr-only"> about {title}</span>
          </span>
        </Link>
        <Link href="/contact" className="inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline">
          Get quote <span className="sr-only">for {title}</span>
        </Link>
      </div>
    </div>
  );
}

/** Marketing and AI: the smaller half of the services, after the development sections. */
export default function Growth() {
  return (
    <section id="grow" className={`${SECTION} scroll-mt-20 bg-(--rd-surface)`}>
      <div className={WRAP}>
        <SectionHead
          label="How We Help You Grow"
          title="Digital Marketing Solutions & AI Automation"
          intro="Once your website or app is live, we help people find it with SEO, ads and social media, and save your team time with AI."
        />
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="rd-display text-[1.75rem] text-(--rd-brand-text) lg:text-[2.25rem]">Marketing</p>
            <p className="mt-2 mb-6 max-w-[46ch]">Bring the right visitors to your website or app and turn them into enquiries.</p>
            <div className="grid gap-x-12 sm:grid-cols-2">
              {marketing.map((service) => (
                <Card key={service.title} {...service} />
              ))}
            </div>
          </div>
          <div className="lg:col-span-4">
            <p className="rd-display text-[1.75rem] text-(--rd-brand-text) lg:text-[2.25rem]">AI</p>
            <p className="mt-2 mb-6 max-w-[46ch]">Let software handle repeat work and answer your customers at any hour.</p>
            <div className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-1">
              {ai.map((service) => (
                <Card key={service.title} {...service} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
