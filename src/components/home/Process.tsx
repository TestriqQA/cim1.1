import React from "react";
import { WRAP } from "@/components/redesign/Section";
import { buildProcess } from "@/components/home/buildSteps";

// The six steps are a real staircase on wide screens.
const stairs = [
  "bg-[#5c3590] xl:row-start-2 xl:min-h-[20rem]",
  "bg-[#6b41a3] xl:row-start-2 xl:min-h-[23rem]",
  "bg-[#7a4bb8] xl:row-start-2 xl:min-h-[26rem]",
  "bg-[#97288e] xl:row-start-2 xl:min-h-[29rem]",
  "bg-[#ac3ea2] xl:row-span-2 xl:row-start-1 xl:min-h-[34.5rem]",
  "rd-on-cta xl:row-span-2 xl:row-start-1 xl:min-h-[40rem]",
];

export default function Process() {
  return (
    <section id="how-we-build" className="rd-on-brand scroll-mt-16 overflow-hidden bg-(--rd-brand) pt-14 text-(--rd-on-brand) md:pt-20 lg:pt-24">
      <div className={`${WRAP} grid gap-3 pb-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 xl:items-end xl:gap-0 xl:pb-0`}>
        <div className="mb-7 sm:col-span-2 lg:col-span-3 xl:col-span-4 xl:mb-12 xl:self-start xl:pr-12">
          <p className="mb-3 font-semibold text-(--rd-cta)">Our Proven Method</p>
          <h2 className="rd-big">{buildProcess.title}</h2>
          <p className="mt-5 max-w-[60ch] text-(--rd-on-brand-muted)">{buildProcess.intro}</p>
        </div>
        {buildProcess.steps.map((step, i) => (
          <div
            key={step.id}
            id={step.id}
            style={{ "--col": i + 1 } as React.CSSProperties}
            className={`rd-step scroll-mt-24 p-6 max-sm:grid max-sm:grid-cols-[3.25rem_1fr] max-sm:p-5 max-xl:rounded-lg xl:col-start-(--col) xl:p-5 2xl:p-7 ${stairs[i]}`}
          >
            <div className="rd-display text-[3.5rem] leading-none max-sm:text-[2.75rem] xl:text-[4.5rem]">{i + 1}</div>
            <div>
              <h3 className="text-[1.75rem] sm:mt-4">{step.title}</h3>
              <p className="mt-1 font-semibold">{step.time}</p>
              <p className="mt-2 max-w-[40ch] sm:mt-3 xl:text-[0.9375rem]">{step.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
