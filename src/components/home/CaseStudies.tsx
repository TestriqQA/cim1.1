import React from "react";
import { SECTION, SectionHead, WRAP } from "@/components/redesign/Section";

export default function CaseStudies() {
  const caseStudies = [
    {
      company: "Ved Solutions",
      industry: "B2B SaaS",
      title: "Lead-gen overhaul that scaled pipeline",
      description:
        "Comprehensive funnel redesign, targeted content and a paid media program delivered a significant increase in qualified leads and a meaningful reduction in CAC within 3 months.",
      metric: "Growth",
      metricLabel: "Leads",
    },
    {
      company: "Maple",
      industry: "EdTech",
      title: "Automation & chatbot for student engagement",
      description:
        "Implemented an AI chatbot paired with CRM automation to reduce manual support and increase student engagement; saved significant hours per month and improved retention.",
      metric: "Significant",
      metricLabel: "Hours Saved",
    },
    {
      company: "HealthCare Plus",
      industry: "Healthcare",
      title: "SEO & content growth program",
      description:
        "A targeted technical SEO program and topical content strategy tripled organic traffic across multiple service lines within 6 months.",
      metric: "Growth",
      metricLabel: "Traffic",
    },
  ];

  return (
    <section className={`${SECTION} bg-(--rd-surface)`}>
      <div className={WRAP}>
        <SectionHead label="Client Success" title="Real projects, measurable outcomes" />
        <div className="border-t-2 border-(--rd-ink)">
          {caseStudies.map((cs) => (
            <article
              key={cs.company}
              className="grid gap-x-10 gap-y-4 border-b border-(--rd-line) py-8 md:py-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <p className="rd-display text-[2.75rem] text-(--rd-brand-text) lg:text-[3.5rem]">{cs.metric}</p>
                <p className="mt-1 text-lg">{cs.metricLabel}</p>
              </div>
              <div className="lg:col-span-6">
                <h3 className="text-[1.625rem] lg:text-[2rem]">{cs.title}</h3>
                <p className="mt-3 max-w-[64ch] text-(--rd-muted)">{cs.description}</p>
              </div>
              <div className="lg:col-span-2 lg:text-right">
                <p className="font-semibold">{cs.company}</p>
                <p className="text-(--rd-muted)">{cs.industry}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
