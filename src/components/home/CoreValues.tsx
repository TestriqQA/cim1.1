import React from "react";
import Link from "next/link";
import { SECTION, SectionHead, WRAP } from "@/components/redesign/Section";

export default function CoreValues() {
  const coreValues = [
    {
      title: "Full-Stack Strategy & Execution",
      description: (
        <>
          From{" "}
          <Link
            href="/services/web-design-development"
            className="rd-inline"
          >
            custom website development
          </Link>{" "}
          to{" "}
          <Link
            href="/services/ai-workflows-automations-services"
            className="rd-inline"
          >
            AI-powered marketing automation
          </Link>
          , we provide end-to-end web development services that eliminate the
          need for multiple vendors. Our integrated approach ensures your web
          design, mobile apps, SEO, and performance marketing work in perfect
          harmony.
        </>
      ),
      bullets: [
        "Single point of accountability",
        "Unified brand experience",
        "Faster deployment",
        "Reduced vendor overhead",
      ],
    },
    {
      title: "Measurable ROI & Transparent Reporting",
      description: (
        <>
          Every web development project is built around clearly defined KPIs and
          real-time analytics dashboards. We focus on what truly matters:{" "}
          <Link
            href="/services/performance-marketing"
            className="rd-inline"
          >
            conversion rates
          </Link>
          ,{" "}
          <Link
            href="/services/seo-services/technical-seo-services"
            className="rd-inline"
          >
            page performance
          </Link>
          , organic visibility, and revenue growth—not vanity metrics.
        </>
      ),
      bullets: [
        "Sub-2s Core Web Vitals",
        "sustained organic growth",
        "faster time-to-market",
        "Rigorous QA process",
      ],
    },
    {
      title: "Partner-Centric Approach & Long-Term Success",
      description: (
        <>
          We&apos;re not a transactional{" "}
          <Link
            href="/services/web-design-development"
            className="rd-inline"
          >
            web development company
          </Link>{" "}
          - we&apos;re your growth co-pilot. With strong client retention, our
          clients stay because we treat their business goals as our own.
        </>
      ),
      bullets: [
        "Dedicated account teams",
        "Proactive optimization",
        "Ongoing training",
        "24/7 priority support",
      ],
    },
  ];

  const panels = [
    { block: "bg-(--rd-brand)", shape: "bg-[#fab900]" },
    { block: "bg-[#97288e]", shape: "bg-[#cbb2ee]" },
    { block: "bg-[#17121f]", shape: "bg-[#97288e]" },
  ];

  return (
    <section id="core-values" className={`${SECTION} bg-(--rd-surface)`}>
      <div className={WRAP}>
        <SectionHead
          label="Our Philosophy"
          title="Why CIM is Your Growth Partner for Web Development & Digital Marketing"
          intro={
            <>
              Our approach is built on transparency, measurable results, and deep
              partnership. As a{" "}
              <Link href="/services/web-design-development" className="rd-inline">
                leading web development company
              </Link>{" "}
              and{" "}
              <Link href="/services/performance-marketing" className="rd-inline">
                digital marketing agency
              </Link>
              , we don&apos;t just build websites - we architect scalable digital
              ecosystems that drive business growth for startups, SMEs, and
              enterprises worldwide.
            </>
          }
        />
        {/* The panels stack on top of each other while the page scrolls. */}
        <div className="grid gap-4 md:gap-6">
          {coreValues.map((value, i) => (
            <div
              key={value.title}
              className={`rd-block sticky overflow-hidden rounded-lg p-6 text-white sm:p-9 lg:min-h-[25rem] lg:p-14 ${panels[i].block}`}
              style={{ top: `${5.5 + i * 1.25}rem` }}
            >
              <div aria-hidden="true" className={`absolute -bottom-24 left-14 hidden size-48 rounded-full lg:block ${panels[i].shape}`} />
              <div className="relative grid gap-x-16 gap-y-5 lg:grid-cols-12">
                <h3 className="text-[1.875rem] sm:text-[2.5rem] lg:col-span-7 lg:text-[2.75rem] xl:text-[3.5rem]">{value.title}</h3>
                <p className="max-w-[54ch] sm:text-lg lg:col-span-5 lg:pt-2">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
