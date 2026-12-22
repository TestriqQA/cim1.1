import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { LogoMark } from "@/components/redesign/Arrows";
import { WRAP } from "@/components/redesign/Section";

export default function CTA() {
  return (
    <section className="rd-on-cta relative overflow-hidden py-16 md:py-24 lg:py-32">
      {/* The logo needs a purple ground: its orange arrow disappears on yellow. */}
      <div className="absolute inset-y-0 right-0 hidden w-[35%] place-items-center bg-(--rd-brand) px-10 lg:grid">
        <LogoMark id="cta-logo" className="h-auto w-full max-w-[25rem]" />
      </div>
      <div className={`${WRAP} relative`}>
        <h2 className="rd-big lg:max-w-[58%]">
          Transform Your Digital Presence with a Web Development Company That
          Delivers Results
        </h2>
        <p className="mt-6 max-w-[56ch] text-lg lg:max-w-[46%]">
          Join the businesses that trust Cinute InfoMedia for web development,
          mobile apps, and digital marketing solutions that drive measurable
          ROI.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="rd-btn rd-btn-brand min-h-14 px-7 text-lg">
            Start Your Free Digital Audit
            <ChevronRight size={20} aria-hidden="true" />
          </Link>
          <Link href="/contact" className="rd-btn min-h-14 bg-transparent px-7 text-lg shadow-[inset_0_0_0_2px_#4b277a] hover:bg-white">
            Request Proposal
          </Link>
        </div>
      </div>
    </section>
  );
}
