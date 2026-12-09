"use client";

import { useLayoutEffect, useRef } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getRelatedServices } from "@/data/relatedServices";
import { getRelatedArticles } from "@/data/serviceBlogLinks";
import { getServiceAccent } from "@/data/serviceAccents";

/**
 * "Related services" block (SEO change report, section 2.1): three normal links
 * to neighbouring service pages, rendered by src/app/services/layout.tsx under
 * every service page. It is a client component to read the pathname and the
 * page's colour; the links are still in the prerendered HTML, which is what
 * crawlers need.
 *
 * Colour: every service page sets its accent as --page-selection-bg on its own
 * <main> (Shopify green, WordPress blue...). This block renders after the page,
 * so it can't inherit it; it copies it into --related-accent once the page is in
 * the DOM. Text uses the accent mixed 55% with --foreground: checked against all
 * 44 accents the service pages use, the worst case is 5.0:1 in light mode
 * (#61dafb) and 5.2:1 in dark (#C7000B), so every page passes 4.5:1. Until the
 * copy runs, the neutral fallbacks apply.
 *
 * "Related articles" (SEO check, 9 Dec 2026): under the services, three blog
 * posts on the page's topic from src/data/serviceBlogLinks.ts, in the same card
 * style, so every service page also links into the blog.
 */
const ACCENT_TEXT = "color-mix(in srgb, var(--related-accent, var(--secondary-text)) 55%, var(--foreground))";

export default function RelatedServices() {
    const pathname = usePathname();
    const related = getRelatedServices(pathname);
    const articles = getRelatedArticles(pathname);
    const ref = useRef<HTMLElement>(null);

    useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return;
        const main = document.querySelector<HTMLElement>('main[style*="--page-selection-bg"]');
        const accent = main ? getComputedStyle(main).getPropertyValue("--page-selection-bg").trim() : "";
        if (accent) el.style.setProperty("--related-accent", accent);
        else el.style.removeProperty("--related-accent");
    }, [pathname]);

    if (related.length === 0 && articles.length === 0) return null;

    const accent = getServiceAccent(pathname);
    const accentVars = {
        "--rs-accent": accent,
    } as CSSProperties;

    return (
        <aside
            ref={ref}
            aria-labelledby={related.length > 0 ? "related-services-heading" : "related-articles-heading"}
            className="py-16 md:py-20"
            style={{ backgroundColor: "var(--background)", ...accentVars }}
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12 xl:px-20">
                {related.length > 0 && (<>
                <h2
                    id="related-services-heading"
                    className="text-3xl md:text-5xl font-bold text-center mb-10 md:mb-12"
                    style={{ color: "var(--foreground)" }}
                >
                    Related <span style={{ color: ACCENT_TEXT }}>Services</span>
                </h2>
                {/* Phones (user, 1 Dec 2026: "fix this for small screen"): each card is
                    a compact row, the category and name on the left and the arrow
                    on the right ("View service" stays for screen readers). From
                    768px the cards are the original 3-across columns. */}
                <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6">
                    {related.map((service) => (
                        <li key={service.href}>
                            <Link
                                href={service.href}
                                className="group flex h-full flex-row md:flex-col items-center md:items-stretch justify-between md:justify-start gap-3 md:gap-2 rounded-2xl border border-[var(--border-color)] px-4 py-3.5 sm:px-5 sm:py-4 md:p-8 transition duration-200 ease-out hover:border-[var(--related-accent,var(--border-color))] hover:-translate-y-1 focus-visible:outline-none focus-visible:border-[var(--related-accent,var(--border-color))] focus-visible:-translate-y-1 motion-reduce:transition-colors motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0"
                                style={{ backgroundColor: "var(--card-bg)" }}
                            >
                                <span className="flex min-w-0 flex-col gap-0.5 md:gap-2">
                                    <span className="text-xs font-semibold" style={{ color: "var(--secondary-text)" }}>
                                        {service.category}
                                    </span>
                                    <span className="text-base sm:text-lg font-semibold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--rs-accent)]">
                                        {service.name}
                                    </span>
                                </span>
                                <span
                                    className="flex-shrink-0 md:mt-auto inline-flex items-center gap-1.5 md:pt-2 text-sm font-medium"
                                    style={{ color: ACCENT_TEXT }}
                                >
                                    <span className="sr-only md:not-sr-only">View service</span>
                                    <ArrowRight className="w-5 h-5 md:w-4 md:h-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
                </>)}
                {articles.length > 0 && (
                    <>
                        <h2
                            id="related-articles-heading"
                            className={`text-3xl md:text-5xl font-bold text-center mb-10 md:mb-12 ${related.length > 0 ? "mt-16 md:mt-20" : ""}`}
                            style={{ color: "var(--foreground)" }}
                        >
                            Related <span style={{ color: ACCENT_TEXT }}>Articles</span>
                        </h2>
                        <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6">
                            {articles.map((article) => (
                                <li key={article.href}>
                                    <Link
                                        href={article.href}
                                        className="group flex h-full flex-row md:flex-col items-center md:items-stretch justify-between md:justify-start gap-3 md:gap-2 rounded-2xl border border-[var(--border-color)] px-4 py-3.5 sm:px-5 sm:py-4 md:p-8 transition duration-200 ease-out hover:border-[var(--related-accent,var(--border-color))] hover:-translate-y-1 focus-visible:outline-none focus-visible:border-[var(--related-accent,var(--border-color))] focus-visible:-translate-y-1 motion-reduce:transition-colors motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0"
                                        style={{ backgroundColor: "var(--card-bg)" }}
                                    >
                                        <span className="flex min-w-0 flex-col gap-0.5 md:gap-2">
                                            <span className="text-xs font-semibold" style={{ color: "var(--secondary-text)" }}>
                                                Blog
                                            </span>
                                            <span className="text-base sm:text-lg font-semibold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--rs-accent)]">
                                                {article.title}
                                            </span>
                                        </span>
                                        <span
                                            className="flex-shrink-0 md:mt-auto inline-flex items-center gap-1.5 md:pt-2 text-sm font-medium"
                                            style={{ color: ACCENT_TEXT }}
                                        >
                                            <span className="sr-only md:not-sr-only">Read article</span>
                                            <ArrowRight className="w-5 h-5 md:w-4 md:h-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </>
                )}
            </div>
        </aside>
    );
}
