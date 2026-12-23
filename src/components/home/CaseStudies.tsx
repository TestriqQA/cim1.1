import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SECTION, SectionHead, WRAP } from "@/components/redesign/Section";

/** One phone, 21 numbered events: the project in one picture. Decoration only. */
function EventsPhone() {
  return (
    <svg viewBox="0 0 320 400" aria-hidden="true" className="mx-auto block h-auto w-full max-w-[22rem] lg:max-w-[28rem]">
      <path d="M20 44A44 44 0 0 1 64 0h192a44 44 0 0 1 44 44v356H20z" fill="#6b41a3" />
      <path d="M34 46a32 32 0 0 1 32-32h188a32 32 0 0 1 32 32v354H34z" fill="#ffffff" />
      <rect x="124" y="26" width="72" height="14" rx="7" fill="#17121f" />
      {Array.from({ length: 21 }, (_, i) => {
        const x = 50 + (i % 3) * 76;
        const y = 58 + Math.floor(i / 3) * 49;
        const [ground, ink] = i % 5 === 0 ? ["#fab900", "#111827"] : i % 2 ? ["#97288e", "#ffffff"] : ["#4b277a", "#ffffff"];
        return (
          <g key={i}>
            <rect x={x} y={y} width="68" height="41" rx="7" fill={ground} />
            <text x={x + 34} y={y + 28} textAnchor="middle" fontSize="21" fontWeight="600" fill={ink}>
              {i + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function CaseLink({ slug, client }: { slug: string; client: string }) {
  return (
    <Link href={`/portfolio/${slug}`} className="rd-btn mt-8 self-start">
      <span>
        Read the case study<span className="sr-only"> about {client}</span>
      </span>
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  );
}

/**
 * Two development projects and one AI project. The facts come from
 * src/data/portfolio.ts; the YouTooCanRun figures are dated there, so re-read
 * them before changing the date shown here.
 */
export default function CaseStudies() {
  return (
    <section id="projects" className={`${SECTION} scroll-mt-20 bg-(--rd-surface)`}>
      <div className={WRAP}>
        <SectionHead label="Client Success" title="Real projects, measurable outcomes" />

        <article className="rd-on-brand grid overflow-hidden rounded-lg bg-[#17121f] text-white lg:grid-cols-12">
          <div className="flex flex-col p-6 sm:p-9 lg:col-span-7 lg:p-12 xl:p-14">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <Image src="/images/logos/you-too-can-run.png" alt="YouTooCanRun" width={350} height={150} className="h-14 w-auto rounded bg-white" />
              <p className="text-[#d3cedd]">iOS and Android app, sports events</p>
            </div>
            <h3 className="mt-8 text-[2rem] sm:text-[2.75rem] xl:text-[3.5rem]">One mobile app for 21 events and 5 brands</h3>
            <p className="mt-5 max-w-[58ch] text-[#d3cedd] sm:text-lg">
              We built one Flutter app and one Laravel backend that run every YouTooCanRun event. Organizers set up a new event in the admin panel, so nobody has to build a new app.
            </p>
            <dl className="mt-9 grid gap-x-8 gap-y-5 border-t border-[#4a4356] pt-7 sm:grid-cols-3">
              {[
                ["21", "Events on one codebase"],
                ["14,989", "Participants"],
                ["853", "Automated tests"],
              ].map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-[#d3cedd]">{label}</dt>
                  <dd className="rd-display text-[2.5rem] text-(--rd-cta) xl:text-[3rem]">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-[#b9b4c4]">Figures as of October 2026.</p>
            <CaseLink slug="youtoocanrun-event-platform" client="YouTooCanRun" />
          </div>
          <div className="flex items-end bg-[#97288e] px-6 pt-10 lg:col-span-5 lg:pt-14">
            <EventsPhone />
          </div>
        </article>

        <article className="mt-4 grid overflow-hidden rounded-lg bg-(--rd-tint) md:mt-6 lg:grid-cols-12">
          <div className="flex items-center bg-(--rd-cta) p-4 sm:p-8 lg:col-span-7 lg:p-10">
            <Image
              src="/images/work/hobby-card-shop-storefront.webp"
              alt="Homepage of The Hobby Card Shop online store"
              width={1440}
              height={745}
              sizes="(max-width: 1024px) 92vw, 50vw"
              className="h-auto w-full rounded-md"
            />
          </div>
          <div className="flex flex-col p-6 sm:p-9 lg:col-span-5 lg:p-11">
            <p className="font-semibold">The Hobby Card Shop</p>
            <p className="text-(--rd-muted)">Online store, trading cards</p>
            <h3 className="mt-6 text-[1.875rem] sm:text-[2.25rem] xl:text-[2.75rem]">A custom online store the client runs without a developer</h3>
            <p className="mt-4 text-(--rd-muted)">
              Designed and coded from scratch on WordPress and WooCommerce, with no ready-made template. The client adds products, prices and content from the admin panel.
            </p>
            <CaseLink slug="hobby-card-shop-wordpress-ecommerce" client="The Hobby Card Shop" />
          </div>
        </article>

        <article className="mt-4 grid gap-x-10 gap-y-4 rounded-lg bg-(--rd-bg) p-6 sm:p-9 md:mt-6 lg:grid-cols-12 lg:p-11">
          <div className="lg:col-span-4">
            <p className="rd-display text-[2.25rem] text-(--rd-brand-text) lg:text-[2.75rem]">Significant</p>
            <p className="mt-1">Hours Saved</p>
          </div>
          <div className="lg:col-span-6">
            <h3 className="text-2xl lg:text-[1.75rem]">Automation & chatbot for student engagement</h3>
            <p className="mt-3 max-w-[64ch] text-(--rd-muted)">
              Implemented an AI chatbot paired with CRM automation to reduce manual support and increase student engagement; saved significant hours per month and improved retention.
            </p>
          </div>
          <div className="lg:col-span-2 lg:text-right">
            <p className="font-semibold">Maple</p>
            <p className="text-(--rd-muted)">EdTech</p>
          </div>
        </article>

        <Link href="/portfolio" className="rd-btn rd-btn-plain mt-8 w-full sm:w-auto md:mt-10">
          See all projects
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
