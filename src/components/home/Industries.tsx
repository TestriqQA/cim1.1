import React from "react";
import Link from "next/link";
import { SECTION, SectionHead, WRAP } from "@/components/redesign/Section";

export default function Industries() {
  const industriesServed = [
    <>
      IT &{" "}
      <Link
        href="/services/web-design-development/saas-development-services"
        className="rd-inline"
      >
        SaaS
      </Link>
    </>,
    <>
      <Link
        href="/services/web-design-development/edtech-lms"
        className="rd-inline"
      >
        EdTech
      </Link>{" "}
      & E-Learning
    </>,
    <>
      <Link
        href="/services/web-design-development/healthcare-portals"
        className="rd-inline"
      >
        Healthcare
      </Link>{" "}
      & Wellness
    </>,
    <>
      <Link
        href="/services/web-design-development/fintech-solutions"
        className="rd-inline"
      >
        Financial Services
      </Link>
    </>,
    <>
      <Link
        href="/services/web-design-development/ecommerce-development-company"
        className="rd-inline"
      >
        E-Commerce
      </Link>{" "}
      &{" "}
      <Link
        href="/blog/ecommerce-ux-designing-conversion"
        className="rd-inline"
      >
        Retail
      </Link>
    </>,
    <>
      <Link
        href="/services/web-design-development/business-corporate"
        className="rd-inline"
      >
        B2B
      </Link>{" "}
      <Link
        href="/blog/digital-marketing-strategy-planning-to-execution"
        className="rd-inline"
      >
        Professional Services
      </Link>
    </>,
  ];

  return (
    <section id="industries" className={`${SECTION} bg-(--rd-tint)`}>
      <div className={WRAP}>
        <SectionHead
          label="Industry Focus"
          title="Expertise Across Key Sectors"
          intro="Our experience spans diverse industries, ensuring tailored strategies that deliver results."
        />
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:gap-x-8 lg:gap-y-5">
          {industriesServed.map((industry, index) => (
            <div key={index} className="rd-display flex items-center gap-4 text-[1.75rem] text-(--rd-brand-text) sm:text-[2.5rem] lg:gap-6 lg:text-[2.75rem] xl:text-[3.25rem]">
              <span aria-hidden="true" className="size-[0.32em] shrink-0 rounded-full bg-(--rd-accent)" />
              <span>{industry}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
