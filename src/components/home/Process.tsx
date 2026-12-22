import React from "react";
import { WRAP } from "@/components/redesign/Section";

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

  // The four steps are a real staircase on wide screens.
  const stairs = [
    "bg-[#5c3590] lg:col-start-1 lg:row-start-2",
    "bg-[#6b41a3] lg:col-start-2 lg:row-start-2 lg:min-h-[26rem]",
    "bg-[#97288e] lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:min-h-[31.5rem]",
    "rd-on-cta lg:col-start-4 lg:row-span-2 lg:row-start-1 lg:min-h-[37rem]",
  ];

  return (
    <section id="audit-process" className="rd-on-brand overflow-hidden bg-(--rd-brand) pt-14 text-(--rd-on-brand) md:pt-20 lg:pt-24">
      <div className={`${WRAP} grid gap-3 pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:items-end lg:gap-0 lg:pb-0`}>
        <div className="mb-7 sm:col-span-2 lg:mb-12 lg:self-start lg:pr-12">
          <p className="mb-3 font-semibold text-(--rd-cta)">Our Proven Method</p>
          <h2 className="rd-big">Your 4-Step Digital Audit & Growth Roadmap</h2>
          <p className="mt-5 max-w-[54ch] text-(--rd-on-brand-muted)">
            Every successful project starts with understanding where you are and where you want to go. Our proven 4-step framework has guided 300+ businesses to digital excellence.
          </p>
        </div>
        {digitalAuditSteps.map((item, i) => (
            <div key={item.step} className={`rd-step p-6 max-lg:rounded-lg lg:p-7 xl:p-8 ${stairs[i]}`}>
              <div className="rd-display text-[4rem] leading-none lg:text-[5.5rem]">{item.step}</div>
              <h3 className="mt-5 text-2xl">{item.title}</h3>
              <p className="mt-2 max-w-[40ch]">{item.description}</p>
            </div>
        ))}
      </div>
    </section>
  );
}
