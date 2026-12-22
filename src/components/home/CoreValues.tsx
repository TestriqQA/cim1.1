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

  return (
    <section id="core-values" className={`${SECTION} bg-(--rd-bg)`}>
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
        <div className="border-t border-(--rd-line)">
          {coreValues.map((value) => (
            <div key={value.title} className="grid gap-x-12 gap-y-3 border-b border-(--rd-line) py-7 md:py-9 lg:grid-cols-12">
              <h3 className="text-[1.375rem] lg:col-span-5 lg:text-[1.75rem]">{value.title}</h3>
              <p className="max-w-[72ch] text-(--rd-muted) lg:col-span-7">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
