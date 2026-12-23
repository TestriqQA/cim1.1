import React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { H2, SECTION, WRAP } from "@/components/redesign/Section";

export default function FAQ() {
  const faqs = [
    {
      q: "What makes Cinute InfoMedia different from other web development companies?",
      a: "We combine technical excellence with business strategy. Unlike typical web development agencies that just code to specs, we act as your growth partner - providing strategic guidance, data-driven recommendations, and continuous optimization. Our strong client retention and 300+ successful projects speak to our partnership approach.",
    },
    {
      q: "What web development services do you offer?",
      a: (
        <>
          We offer comprehensive solutions including{" "}
          <Link
            href="/services/web-design-development"
            className="rd-inline"
          >
            custom website development
          </Link>{" "}
          (corporate,{" "}
          <Link
            href="/services/web-design-development/ecommerce-development-company"
            className="rd-inline"
          >
            e-commerce
          </Link>
          ,{" "}
          <Link
            href="/services/web-design-development/saas-development-services"
            className="rd-inline"
          >
            SaaS
          </Link>
          ),{" "}
          <Link
            href="/services/mobile-app-development"
            className="rd-inline"
          >
            mobile app development
          </Link>{" "}
          (
          <Link
            href="/services/mobile-app-development/ios-app-development-company"
            className="rd-inline"
          >
            iOS
          </Link>
          ,{" "}
          <Link
            href="/services/mobile-app-development/android-app-development-company"
            className="rd-inline"
          >
            Android
          </Link>
          ,{" "}
          <Link
            href="/blog/mobile-app-development-trends-2026"
            className="rd-inline"
          >
            cross-platform
          </Link>
          ), web applications with modern frameworks (
          <Link
            href="/blog/future-web-development-nextjs"
            className="rd-inline"
          >
            Next.js
          </Link>
          , React, Laravel),{" "}
          <Link
            href="/services/web-design-development/wordpress-development-services"
            className="rd-inline"
          >
            WordPress development
          </Link>
          , e-commerce development (
          <Link
            href="/services/web-design-development/shopify-development-services"
            className="rd-inline"
          >
            Shopify
          </Link>
          ,{" "}
          <Link
            href="/services/web-design-development/wordpress-development-services"
            className="rd-inline"
          >
            WooCommerce
          </Link>
          ), Progressive Web Apps (PWA), and API development & integrations.
        </>
      ),
    },
    {
      q: "How much does professional website development cost?",
      a: "Website development costs vary based on complexity, features, and scope. Our projects typically range from $5,000 for basic corporate websites to $50,000+ for enterprise e-commerce platforms or custom SaaS applications. We provide transparent, fixed-price quotes after understanding your requirements during the free consultation.",
    },
    {
      q: "Do you provide SEO services with web development?",
      a: (
        <>
          Yes! Every website we build includes foundational{" "}
          <Link
            href="/services/seo-services/technical-seo-services"
            className="rd-inline"
          >
            technical SEO
          </Link>{" "}
          - optimized code structure, mobile responsiveness, fast loading
          speeds, semantic HTML, and proper schema markup. We also offer
          comprehensive{" "}
          <Link
            href="/services/seo-services"
            className="rd-inline"
          >
            SEO services
          </Link>{" "}
          as an ongoing engagement, including keyword strategy, content
          optimization, link building, and performance tracking.
        </>
      ),
    },
    {
      q: "What is your web development process and timeline?",
      a: "Our proven 6-phase Agile methodology: Discovery & Planning (1-2 weeks), Design & Prototyping (2-3 weeks), Development & Coding (3-16 weeks), Testing & QA (1-2 weeks), Deployment & Launch (1 week), and Post-Launch Support (30 days included, then maintenance plans). Typical corporate website: 8-10 weeks | E-commerce platform: 12-16 weeks | Custom SaaS: 16-24 weeks.",
    },
    {
      q: "Do you work with businesses outside India?",
      a: "Absolutely! While we're based in India, 60% of our clients are in the US, EU, UK, and APAC regions. We have extensive experience with global time zones, international compliance requirements (GDPR, ADA, WCAG), and multi-currency/multi-language implementations.",
    },
    {
      q: "What happens after my website launches?",
      a: "We don't believe in 'launch and abandon.' Every web development project includes 30 days of post-launch support. After that, we offer flexible maintenance packages covering security updates, performance monitoring, content updates, and continuous optimization. Many clients transition to our ongoing digital marketing services for sustained growth.",
    },
    {
      q: "Can you integrate AI and automation into my website?",
      a: (
        <>
          Yes! We&apos;re pioneers in{" "}
          <Link
            href="/services/ai-workflows-automations-services"
            className="rd-inline"
          >
            AI-driven web solutions
          </Link>{" "}
          including{" "}
          <Link
            href="/services/ai-chatbots-services"
            className="rd-inline"
          >
            AI-powered chatbots
          </Link>{" "}
          for customer support,{" "}
          <Link
            href="/blog/ai-workflows-automating-business-processes"
            className="rd-inline"
          >
            workflow automation
          </Link>{" "}
          (CRM, email, reporting), personalized user experiences with machine
          learning, intelligent search and recommendation engines, and
          predictive analytics dashboards.
        </>
      ),
    },
  ];

  // Native details: every answer stays in the served HTML, as the FAQPage
  // schema needs, and the shared name keeps one answer open at a time.
  return (
    <section className={`${SECTION} bg-(--rd-surface)`}>
      <div className={`${WRAP} grid gap-x-12 gap-y-8 lg:grid-cols-12`}>
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <p className="mb-3 font-semibold text-(--rd-brand-text)">FAQ</p>
          <h2 className={H2}>Frequently Asked Questions</h2>
          <p className="mt-4 max-w-[44ch] text-(--rd-muted)">
            Answers to common questions about services, pricing and timelines
          </p>
        </div>
        <div className="border-t border-(--rd-line) lg:col-span-8">
          {faqs.map((faq, i) => (
            <details key={faq.q} name="home-faq" open={i === 0} className="group border-b border-(--rd-line)">
              <summary className="flex list-none items-start justify-between gap-5 py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg group-open:text-(--rd-brand-text) lg:text-xl">{faq.q}</h3>
                <ChevronDown size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-(--rd-muted) group-open:rotate-180" />
              </summary>
              <div className="max-w-[72ch] pb-6 text-(--rd-muted)">{faq.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
