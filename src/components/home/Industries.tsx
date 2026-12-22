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
    <section id="industries" className={`${SECTION} bg-(--rd-bg)`}>
      <div className={WRAP}>
        <SectionHead
          label="Industry Focus"
          title="Expertise Across Key Sectors"
          intro="Our experience spans diverse industries, ensuring tailored strategies that deliver results."
        />
        <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {industriesServed.map((industry, index) => (
            <div key={index} className="rd-display border-t border-(--rd-line) py-5 text-xl md:py-6 lg:text-2xl">
              {industry}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
