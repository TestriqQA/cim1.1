import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LogoMark } from "@/components/redesign/Arrows";
import { WRAP } from "@/components/redesign/Section";

export default function Hero() {
  return (
    <section className="rd-hero rd-on-brand relative overflow-hidden bg-(--rd-brand) text-(--rd-on-brand)">
      <div className={`${WRAP} relative pt-12 md:pt-16`}>
        <p className="mb-5 font-semibold text-(--rd-cta)">Digital Presence & Digital Growth</p>
        <h1 className="rd-mega">
          <span className="lg:whitespace-nowrap">Expert Web Development Company</span>{" "}
          <span className="block text-(--rd-cta) lg:whitespace-nowrap">Engineered for Global Growth</span>
        </h1>

        <div className="mt-8 grid gap-x-12 gap-y-12 md:mt-12 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:pb-20">
            <p className="max-w-[52ch] text-base text-(--rd-on-brand-muted) sm:text-lg">
              We are your full-stack partner for online success, specializing in{" "}
              <Link href="/services/web-design-development" prefetch={false} className="rd-inline">
                high-converting websites
              </Link>
              ,{" "}
              <Link href="/services/seo-services" prefetch={false} className="rd-inline">
                strategic SEO
              </Link>
              ,{" "}
              <Link href="/services/ai-workflows-automations-services" prefetch={false} className="rd-inline">
                AI-powered automation
              </Link>
              , and{" "}
              <Link href="/services/performance-marketing" prefetch={false} className="rd-inline">
                performance marketing
              </Link>{" "}
              to ensure your brand stands out and scales globally.
            </p>
            <Link href="/contact" className="rd-btn mt-8 min-h-14 w-full px-7 text-lg sm:w-auto">
              Start Your Free Digital Audit
              <ArrowRight size={21} aria-hidden="true" />
            </Link>
            <div className="mt-10 grid gap-x-8 gap-y-5 border-t border-(--rd-on-brand-line) pt-6 sm:grid-cols-2">
              <div>
                <h2 className="rd-small text-lg">Data-first growth</h2>
                <p className="mt-1 text-[0.9375rem] text-(--rd-on-brand-muted)">
                  Continuous testing, analytics & dashboards
                </p>
              </div>
              <div>
                <h2 className="rd-small text-lg">Human-centered design</h2>
                <p className="mt-1 text-[0.9375rem] text-(--rd-on-brand-muted)">UX backed by research</p>
              </div>
            </div>
          </div>

          <div className="pb-14 lg:col-span-7 lg:-mt-6 lg:pb-16">
            <LogoMark
              id="hero-logo"
              className="-mr-6 ml-auto h-auto w-full max-w-[27rem] sm:max-w-[32rem] lg:mr-0 lg:max-w-[34rem]"
            />
          </div>
        </div>
      </div>

      <div className="relative bg-(--rd-footer)">
        <div className={`${WRAP} grid grid-cols-3 divide-x divide-[#4a4356]`}>
          {[
            ["50+", "Projects"],
            ["High", "Satisfaction"],
            ["24/7", "Support"],
          ].map(([value, label]) => (
            <div key={label} className="flex flex-col gap-x-4 px-4 py-5 first:pl-0 sm:flex-row sm:items-baseline sm:px-8 md:py-6">
              <div className="rd-display text-2xl sm:text-[2rem]">{value}</div>
              <div className="text-sm text-[#d3cedd] sm:text-base">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
