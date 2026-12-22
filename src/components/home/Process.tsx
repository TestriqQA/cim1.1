import React from "react";
import { SECTION, SectionHead, WRAP } from "@/components/redesign/Section";

export default function Process() {
  const digitalAuditSteps = [
    {
      step: 1,
      title: "Discovery & Goal Setting",
      description:
        "Define your current digital footprint, target audience, and key performance indicators.",
    },
    {
      step: 2,
      title: "Technical Audit",
      description:
        "In-depth analysis of your website, SEO, and performance infrastructure.",
    },
    {
      step: 3,
      title: "Strategy Blueprint",
      description:
        "A customized plan outlining immediate wins and long-term growth strategies.",
    },
    {
      step: 4,
      title: "Execution & Optimization",
      description:
        "Implementing the plan with continuous monitoring and data-driven adjustments.",
    },
  ];

  return (
    <section id="audit-process" className={`${SECTION} rd-on-brand bg-(--rd-brand) text-(--rd-on-brand)`}>
      <div className={WRAP}>
        <SectionHead
          onBrand
          label="Our Proven Method"
          title="Your 4-Step Digital Audit & Growth Roadmap"
          intro="Every successful project starts with understanding where you are and where you want to go. Our proven 4-step framework has guided 300+ businesses to digital excellence."
        />
        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {digitalAuditSteps.map((item) => (
            <div key={item.step} className="border-t border-(--rd-on-brand-line) pt-5">
              <div className="rd-display text-[2.75rem] text-(--rd-cta)">{item.step}</div>
              <h3 className="mt-3 text-[1.375rem]">{item.title}</h3>
              <p className="mt-2 max-w-[44ch] text-(--rd-on-brand-muted)">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
