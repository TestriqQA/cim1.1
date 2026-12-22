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
        <div className="grid gap-4 md:gap-5 lg:grid-cols-3">
          {caseStudies.map((cs) => (
            <article key={cs.company} className="flex flex-col rounded-lg bg-(--rd-tint) p-6 md:p-8">
              <p className="font-semibold">{cs.company}</p>
              <p className="text-sm text-(--rd-muted)">{cs.industry}</p>
              <h3 className="mt-5 text-2xl">{cs.title}</h3>
              <p className="mt-3 grow text-(--rd-muted)">{cs.description}</p>
              <p className="mt-6 flex flex-wrap items-baseline gap-x-2 border-t border-(--rd-field) pt-4">
                <span className="rd-display text-2xl text-(--rd-brand-text)">{cs.metric}</span>
                <span className="text-(--rd-muted)">{cs.metricLabel}</span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
