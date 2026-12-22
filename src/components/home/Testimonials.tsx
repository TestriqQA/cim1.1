import React from "react";
import { SECTION, SectionHead, WRAP } from "@/components/redesign/Section";

export default function Testimonials() {
  const testimonials = [
    {
      // NAME CORRECTION ONLY — the quote text is untouched. The client is
      // Testriq QA Lab: their own site's Organization schema uses that
      // name and the string "Technologies" appears nowhere on
      // [www.testriq.com](https://www.testriq.com). This quote was credited to "Testriq
      // Technologies" here while /portfolio credited the same engagement
      // to Testriq QA Lab, so the site contradicted itself.
      company: "Testriq QA Lab",
      industry: "QA & Testing Solutions",
      quote:
        "Cinute InfoMedia transformed our outdated website into a lead-generation powerhouse. The custom web development solution they delivered exceeded our expectations, and the ongoing SEO support has significantly grown our organic traffic.",
      result: "Strong Organic Traffic",
      avatar: "T",
    },
    {
      company: "CloudScale.io",
      industry: "SaaS Startup",
      quote:
        "As a fast-growing SaaS startup, we needed a web development company that understood scalability. Their team delivered a Next.js application that handles high concurrent traffic with strong performance.",
      result: "High Concurrency",
      avatar: "C",
    },
    {
      company: "CDPL Institute",
      industry: "Education Technology",
      quote:
        "The AI chatbot they built has transformed our customer support. We're saving significant hours monthly while providing better, faster service to our students.",
      result: "Significant Hours Saved",
      avatar: "D",
    },
  ];

  return (
    <section className={`${SECTION} bg-(--rd-bg)`}>
      <div className={WRAP}>
        <SectionHead label="What Our Clients Say" title="Trusted by Industry Leaders" />
        <div className="grid gap-y-10 lg:grid-cols-3 lg:gap-x-12">
          {testimonials.map((t) => (
            <figure key={t.company} className="flex h-full flex-col border-t-2 border-(--rd-brand-text) pt-6">
              <figcaption className="mb-5 flex items-center gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-(--rd-brand) font-semibold text-white">
                  {t.avatar}
                </div>
                <div className="min-w-0 leading-snug">
                  <div className="font-semibold">{t.company}</div>
                  <div className="text-sm text-(--rd-muted)">{t.industry}</div>
                </div>
              </figcaption>
              <blockquote className="grow text-[1.0625rem]">&quot;{t.quote}&quot;</blockquote>
              <p className="mt-5 font-semibold text-(--rd-brand-text)">{t.result}</p>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
