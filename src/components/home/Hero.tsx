"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { HeroCaseStudy } from "@/data/portfolio";
import { WRAP } from "@/components/redesign/Section";

// A swipe shorter than this is a tap or a scroll, not an intent to change card.
const SWIPE_THRESHOLD_PX = 40;

export default function Hero({
  caseStudies,
}: {
  caseStudies: HeroCaseStudy[];
}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const pausedRef = useRef(false);
  const touchStartXRef = useRef<number | null>(null);
  // Set by a click on the card and cleared by the next one, so it survives
  // the pointer leaving — unlike the hover pause.
  const heldRef = useRef(false);
  const swipedRef = useRef(false);

  const step = (delta: number) =>
    setActiveSlide(
      (current) => (current + delta + caseStudies.length) % caseStudies.length,
    );

  // Auto-advance every 3s. It stops while the pointer or keyboard focus is on
  // the carousel, stays stopped after a click until the next one, idles while
  // the tab is in the background, and is off entirely for anyone who asked for
  // reduced motion — an animation nobody is watching is wasted work, and one
  // nobody can stop is a WCAG 2.2.2 failure.
  //
  // Nothing moves here: the cards are stacked and only their opacity changes,
  // so advancing is a single state update and the browser's compositor does
  // the rest off the main thread.
  useEffect(() => {
    if (caseStudies.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      if (pausedRef.current || heldRef.current || document.hidden) return;
      setActiveSlide((current) => (current + 1) % caseStudies.length);
    }, 3000);

    return () => window.clearInterval(id);
  }, [caseStudies.length]);

  // Stacking the cards means there is no scroll container to drag, so the
  // left/right swipe people expect on a phone is restored by hand.
  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartXRef.current = event.changedTouches[0].clientX;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    const startX = touchStartXRef.current;
    touchStartXRef.current = null;
    if (startX === null || caseStudies.length < 2) return;

    const travelled = event.changedTouches[0].clientX - startX;
    if (Math.abs(travelled) < SWIPE_THRESHOLD_PX) return;

    swipedRef.current = true;
    step(travelled < 0 ? 1 : -1);
  };

  return (
    <section className="rd-on-brand bg-(--rd-brand) text-(--rd-on-brand)">
      <div className={`${WRAP} grid items-center gap-10 py-12 md:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20 xl:gap-16`}>
        <div className="lg:col-span-7">
          <p className="mb-5 font-semibold text-(--rd-cta)">Digital Presence & Digital Growth</p>
          <h1 className="text-[2.25rem] sm:text-5xl xl:text-[4rem]">
            Expert Web Development Company{" "}
            <span className="block">Engineered for Global Growth</span>
          </h1>
          <p className="mt-6 max-w-[60ch] text-base text-(--rd-on-brand-muted) sm:text-lg">
            We are your full-stack partner for online success, specializing in{" "}
            <Link href="/services/web-design-development" className="rd-inline">
              high-converting websites
            </Link>
            ,{" "}
            <Link href="/services/seo-services" className="rd-inline">
              strategic SEO
            </Link>
            ,{" "}
            <Link href="/services/ai-workflows-automations-services" className="rd-inline">
              AI-powered automation
            </Link>
            , and{" "}
            <Link href="/services/performance-marketing" className="rd-inline">
              performance marketing
            </Link>{" "}
            to ensure your brand stands out and scales globally.
          </p>
          <Link href="/contact" className="rd-btn mt-8 w-full sm:w-auto">
            Start Your Free Digital Audit
            <ArrowRight size={19} aria-hidden="true" />
          </Link>

          <div className="mt-10 grid max-w-2xl gap-x-10 gap-y-5 border-t border-(--rd-on-brand-line) pt-6 sm:grid-cols-2">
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

        <aside className="lg:col-span-5">
          {/* Case studies carousel. Every card is server-rendered and stays in
              the DOM: the cards are stacked and crossfade rather than mount, so
              each client and its link remain crawlable. */}
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Client case studies"
            className="rounded-lg bg-(--rd-surface) p-5 text-(--rd-ink) sm:p-7"
            onMouseEnter={() => {
              pausedRef.current = true;
            }}
            onMouseLeave={() => {
              pausedRef.current = false;
            }}
            onFocusCapture={() => {
              pausedRef.current = true;
            }}
            onBlurCapture={() => {
              pausedRef.current = false;
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onClick={() => {
              // A swipe ends in a click too; that one changed the slide
              // already and must not also freeze it.
              if (swipedRef.current) {
                swipedRef.current = false;
                return;
              }
              heldRef.current = !heldRef.current;
            }}
          >
            {/* Every slide shares one grid cell, so the card is as tall as the
                tallest slide and nothing reflows. */}
            <div className="grid">
              {caseStudies.map((study, index) => {
                // Hidden slides stay in the markup but leave the tab order and
                // the accessibility tree.
                const isActive = index === activeSlide;

                return (
                  <div
                    key={study.slug}
                    role={isActive ? "group" : undefined}
                    aria-roledescription={isActive ? "slide" : undefined}
                    aria-label={
                      isActive
                        ? `${index + 1} of ${caseStudies.length}: ${study.client}`
                        : undefined
                    }
                    aria-hidden={!isActive || undefined}
                    inert={!isActive || undefined}
                    className={`col-start-1 row-start-1 flex flex-col transition-opacity motion-reduce:transition-none ${
                      isActive
                        ? "opacity-100 delay-150 duration-500"
                        : "pointer-events-none opacity-0 duration-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* The plate follows the mark it carries: a logo drawn for
                          dark ground keeps its dark ground. */}
                      <div
                        className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md border border-(--rd-line)"
                        style={{ backgroundColor: study.logoPlate }}
                      >
                        <Image src={study.logo} alt={study.client} width={48} height={48} className="h-11 w-11 object-contain" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="line-clamp-1 text-xl">{study.client}</h3>
                        <p className="line-clamp-1 text-sm text-(--rd-muted)">{study.category}</p>
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-5 border-t border-(--rd-line) pt-5">
                      {study.metrics.map((metric) => (
                        <div key={metric.label}>
                          <div className="rd-display text-[1.75rem] text-(--rd-brand-text) xl:text-[2rem]">{metric.value}</div>
                          <div className="mt-1.5 line-clamp-2 min-h-[2.8em] text-sm leading-[1.4] text-(--rd-muted)">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <Link
                      href={`/portfolio/${study.slug}`}
                      aria-label={`Case Study: ${study.client}`}
                      className="mt-auto inline-flex min-h-11 w-fit items-center gap-1 pt-3 font-semibold text-(--rd-brand-text) underline-offset-4 hover:underline"
                    >
                      Case Study
                      <ChevronRight size={17} aria-hidden="true" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 divide-x divide-(--rd-on-brand-line)">
            {[
              ["50+", "Projects"],
              ["High", "Satisfaction"],
              ["24/7", "Support"],
            ].map(([value, label]) => (
              <div key={label} className="px-4 first:pl-0 sm:px-6">
                <div className="rd-display text-2xl sm:text-[1.75rem]">{value}</div>
                <div className="mt-1 text-sm text-(--rd-on-brand-muted)">{label}</div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
