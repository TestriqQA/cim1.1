import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { H2, SECTION, WRAP } from "@/components/redesign/Section";

export default function CTA() {
  return (
    <section className={`${SECTION} rd-on-brand bg-(--rd-brand) text-(--rd-on-brand)`}>
      <div className={`${WRAP} grid items-end gap-x-12 gap-y-8 lg:grid-cols-12`}>
        <div className="lg:col-span-8">
          <h2 className={H2}>
            Transform Your Digital Presence with a Web Development Company That
            Delivers Results
          </h2>
          <p className="mt-5 max-w-[62ch] text-(--rd-on-brand-muted) sm:text-lg">
            Join the businesses that trust Cinute InfoMedia for web development,
            mobile apps, and digital marketing solutions that drive measurable
            ROI.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
          <Link href="/contact" className="rd-btn">
            Start Your Free Digital Audit
            <ChevronRight size={18} aria-hidden="true" />
          </Link>
          <Link href="/contact" className="rd-btn rd-btn-line">Request Proposal</Link>
        </div>
      </div>
    </section>
  );
}
