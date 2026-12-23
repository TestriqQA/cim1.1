import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SECTION, SectionHead, WRAP } from "@/components/redesign/Section";
import { SERVICE_ART } from "@/components/home/ServiceArt";

const WEB = "/services/web-design-development";
const APP = "/services/mobile-app-development";

const link = (href: string, text: string) => (
  <Link href={href} className="rd-inline">
    {text}
  </Link>
);

/** The four development services, in large blocks. Marketing and AI are in Growth.tsx. */
export default function Services() {
  const services = [
    {
      title: "Web Design & Development",
      href: WEB,
      art: SERVICE_ART.website,
      block: "bg-(--rd-cta) text-(--rd-cta-ink) rd-on-cta",
      line: "border-[#111827]/25",
      button: "rd-btn-brand",
      bullets: [
        link(`${WEB}/business-corporate`, "Business & corporate websites"),
        link(`${WEB}/landing-pages`, "Landing pages"),
        link(`${WEB}/headless-traditional-cms`, "CMS & headless websites"),
      ],
      result: "Key Results: Sub-2s load times, sustained organic growth",
    },
    {
      title: "Mobile App Development",
      href: APP,
      art: SERVICE_ART.app,
      block: "rd-on-brand bg-(--rd-brand) text-white",
      line: "border-white/30",
      button: "",
      bullets: [
        <>
          Native {link(`${APP}/ios-app-development-company`, "iOS")} &{" "}
          {link(`${APP}/android-app-development-company`, "Android app development")}
        </>,
        <>
          Cross-platform ({link(`${APP}/cross-platform-app-development-company`, "React Native")},{" "}
          {link(`${APP}/cross-platform-app-development-company`, "Flutter")})
        </>,
        link(`${APP}/enterprise-application-development-services`, "Enterprise mobile applications"),
      ],
      result: "Key Results: Faster time-to-market, 21 events and 5 brands on one codebase",
    },
    {
      title: "E-commerce Development",
      href: `${WEB}/ecommerce-development-company`,
      art: SERVICE_ART.store,
      block: "rd-on-brand bg-[#97288e] text-white",
      line: "border-white/30",
      button: "",
      bullets: [
        <>
          {link(`${WEB}/shopify-development-services`, "Shopify")} &{" "}
          {link(`${WEB}/wordpress-development-services`, "WooCommerce")} stores
        </>,
        "Custom online stores, cart & checkout",
        "Products and orders you manage yourself",
      ],
      result: "Key Results: Self-serve store management",
    },
    {
      title: "SaaS & Web Applications",
      href: `${WEB}/saas-development-services`,
      art: SERVICE_ART.dashboard,
      block: "rd-on-brand bg-[#17121f] text-white [[data-theme=dark]_&]:bg-(--rd-tint)",
      line: "border-white/30",
      button: "",
      bullets: [
        link(`${WEB}/saas-development-services`, "Web applications & SaaS platforms"),
        <>
          {link(`${WEB}/nextjs-development-services`, "Next.js")},{" "}
          {link(`${WEB}/react-development-services`, "React")} &{" "}
          {link(`${WEB}/laravel-php`, "Laravel")} builds
        </>,
        "Admin panels, API development & integrations",
      ],
      result: "Key Results: Two live race platforms built in React and Laravel",
    },
  ];

  return (
    <section id="what-we-build" className={`${SECTION} scroll-mt-20 bg-(--rd-bg)`}>
      <div className={WRAP}>
        <SectionHead
          label="What We Build"
          title="Comprehensive Web Development Services"
          intro="From corporate websites and online stores to enterprise mobile apps and SaaS platforms, our professional web development company plans, designs, builds and supports it."
        />
        <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
          {services.map(({ title, href, art: Art, block, line, button, bullets, result }) => (
            <div key={title} className={`rd-block flex flex-col overflow-hidden rounded-lg ${block}`}>
              <div className={`border-b px-4 pt-5 sm:px-8 sm:pt-8 ${line}`}>
                <Art />
              </div>
              <div className="flex grow flex-col p-6 sm:p-9 xl:p-11">
                <h3 className="text-[1.875rem] sm:text-[2.5rem] xl:text-[3rem]">{title}</h3>
                <ul className="mt-6 grid gap-3 sm:text-lg">
                  {bullets.map((bullet, i) => (
                    <li key={i} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-current" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <p className={`mt-6 border-t pt-5 font-semibold ${line}`}>{result}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-7">
                  <Link href={href} className={`rd-btn ${button}`}>
                    <span>
                      Learn more<span className="sr-only"> about {title}</span>
                    </span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                  <Link href="/contact" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                    Get quote <span className="sr-only">for {title}</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
