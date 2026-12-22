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

  // One look per tile, in the order of the list above.
  const tiles = [
    "rd-on-cta col-span-2 lg:row-span-2",
    "bg-(--rd-brand) text-white",
    "bg-(--rd-tint)",
    "bg-(--rd-tint)",
    "bg-[#97288e] text-white",
    "bg-[#17121f] text-white",
    "bg-(--rd-brand) text-white lg:col-span-2",
    "bg-(--rd-tint) max-lg:col-span-2",
  ];

  return (
    <section className="bg-(--rd-surface) py-12 md:py-20">
      <div className={`${WRAP} grid grid-cols-2 gap-3 md:gap-4 lg:auto-rows-[minmax(13.5rem,auto)] lg:grid-cols-4`}>
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`rd-block relative flex min-w-0 flex-col justify-between gap-8 overflow-hidden rounded-lg p-4 sm:p-6 ${i === 0 ? "min-h-72 lg:p-9" : ""} ${tiles[i]}`}
          >
            {i === 0 && (
              <div aria-hidden="true" className="absolute -right-20 -top-20 size-56 rounded-full bg-(--rd-brand) sm:-right-24 sm:-top-24 sm:size-72 lg:-right-28 lg:-top-28" />
            )}
            <div className={`rd-display relative leading-none ${i === 0 ? "text-[5.5rem] sm:text-[8rem] lg:mt-auto xl:text-[10rem]" : "text-[2.5rem] sm:text-6xl"}`}>
              {stat.value}
            </div>
            <div className="relative">
              <div className={`font-semibold leading-snug ${i === 0 ? "text-xl sm:text-2xl" : "text-base sm:text-lg"}`}>{stat.label}</div>
              <div className={`mt-1 leading-snug ${i === 0 ? "text-base" : "text-sm"}`}>{stat.description}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
