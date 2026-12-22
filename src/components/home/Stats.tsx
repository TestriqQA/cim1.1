import React from "react";
import Link from "next/link";
import { WRAP } from "@/components/redesign/Section";

type Stat = {
  value: string;
  label: string;
  description: React.ReactNode;
};

export default function Stats() {
  const stats: Stat[] = [
    {
      value: "320%",
      label: "Qualified Leads Increase",
      description: (
        <>
          Lead-gen overhaul,{" "}
          <Link
            href="/services/performance-marketing"
            className="rd-inline"
          >
            paid media optimization
          </Link>
        </>
      ),
    },
    {
      value: "300+",
      label: "Successful Projects",
      description: (
        <>
          Web, mobile,{" "}
          <Link
            href="/services/ai-workflows-automations-services"
            className="rd-inline"
          >
            AI solutions
          </Link>{" "}
          globally
        </>
      ),
    },
    {
      value: "200+",
      label: "Hours Saved/Month",
      description: (
        <>
          <Link
            href="/services/ai-workflows-automations-services"
            className="rd-inline"
          >
            AI automation
          </Link>{" "}
          &{" "}
          <Link
            href="/services/ai-chatbots-services"
            className="rd-inline"
          >
            chatbot
          </Link>{" "}
          implementations
        </>
      ),
    },
    {
      value: "3x",
      label: "Organic Growth",
      description: (
        <>
          <Link
            href="/services/seo-services"
            className="rd-inline"
          >
            SEO
          </Link>{" "}
          &{" "}
          <Link
            href="/services/seo-services/seo-content-writing-services"
            className="rd-inline"
          >
            content strategy
          </Link>{" "}
          in 6 months
        </>
      ),
    },
    {
      value: "95%",
      label: "Client Retention Rate",
      description: "Partner-centric approach, continuous support",
    },
    {
      value: "2025",
      label: "Founded",
      description: "Established 2025",
    },
    {
      value: "25+",
      label: "Countries Served",
      description: "US, EU, India, APAC, Middle East",
    },
    {
      value: "50+",
      label: "Certified Professionals",
      description: "Google, Meta, AWS certified experts",
    },
  ];

  return (
    <section className="border-b border-(--rd-line) bg-(--rd-surface) py-12 md:py-16">
      <div className={`${WRAP} grid grid-cols-2 gap-x-5 gap-y-9 md:gap-x-10 md:gap-y-12 lg:grid-cols-4`}>
        {stats.map((stat) => (
          <div key={stat.label} className="min-w-0">
            <div className="rd-display text-[2.25rem] text-(--rd-brand-text) md:text-5xl">{stat.value}</div>
            <div className="mt-2 font-semibold leading-snug">{stat.label}</div>
            <div className="mt-1.5 text-sm text-(--rd-muted)">{stat.description}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
