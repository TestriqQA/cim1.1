import Link from "next/link";
import { ArrowDown, ArrowRight, ChevronRight } from "lucide-react";
import { getHighlightMetrics } from "@/data/portfolio";

// Hub masthead. Server component; the <h1> is plain text and paints first.
//
// The strip below the intro is the point of the hero: the strongest measured
// outcomes from across the portfolio, each credited to the client it belongs to
// and linking into that case study. It answers "why should I care" before the
// reader has scrolled, and it is proof rather than decoration — every figure is
// a real published outcome, not a claim written for the header.
//
// Which metrics appear is a DATA decision (`highlight: true` in
// data/portfolio.ts), not a hand-picked list here, so a figure can never end up
// credited to the wrong client.

// max-w-7xl matches services/Hero and the shared CTA, so the page caps as
// one column instead of the sections sprawling while the CTA stays centred.
const container = "mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-12 xl:px-20";
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--rd-brand-text)";

export default function PortfolioHero() {
  const highlights = getHighlightMetrics();

  // When every highlighted outcome belongs to the same client, crediting each
  // cell individually prints that client's name three times and points three
  // links at one URL. Credit once, beneath the strip, and let the figures carry
  // the row. With several clients the per-cell credit is the whole point, so
  // that path is unchanged.
  // One row, at most four figures. `getHighlightMetrics()` already orders
  // quantified outcomes ahead of hedged ones, so the cut keeps the strongest
  // proof rather than whatever happens to be first in the data.
  const cells = highlights.slice(0, 4);

  const soleProject =
    cells.length > 0 &&
    cells.every((h) => h.project.slug === cells[0].project.slug)
      ? cells[0].project
      : null;

  return (
    <section
      className="pt-10 pb-12 md:pt-16 md:pb-20"
      style={{ backgroundColor: "var(--background)" }}
      aria-labelledby="portfolio-heading"
    >
      <div className={container}>
        <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8 md:mb-10">
          <ol
            className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm"
            style={{ color: "var(--secondary-text)" }}
          >
            <li>
              <Link
                href="/"
                className={`${focusRing} inline-block rounded-sm px-1 py-1.5 hover:underline`}
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="flex items-center">
              <ChevronRight className="h-4 w-4" />
            </li>
            <li
              aria-current="page"
              className="py-1.5 font-semibold"
              style={{ color: "var(--brand-blue-text)" }}
            >
              Portfolio
            </li>
          </ol>
        </nav>

        <div className="max-w-3xl">
          <p
            className="text-sm font-semibold uppercase tracking-wider"
            style={{ color: "var(--brand-blue-text)" }}
          >
            Client work
          </p>

          <h1
            id="portfolio-heading"
            className="mt-4 text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl"
            style={{ color: "var(--foreground)" }}
          >
            Our Portfolio
          </h1>

          <p
            className="mt-6 text-lg leading-relaxed md:text-xl"
            style={{ color: "var(--secondary-text)" }}
          >
            Each engagement below is written up in full — the situation, the
            task, the work itself, and what changed as a result.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#case-studies"
              className={`rd-cta ${focusRing} inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white transition-opacity duration-300 hover:opacity-90 sm:w-auto`}
              style={{ backgroundColor: "var(--brand-blue-btn)" }}
            >
              Browse the work
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/get-in-touch"
              className={`${focusRing} inline-flex w-full items-center justify-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold transition-colors duration-300 sm:w-auto`}
              style={{
                borderColor: "var(--border-color)",
                backgroundColor: "var(--card-bg)",
                color: "var(--foreground)",
              }}
            >
              Start a project
            </Link>
          </div>
        </div>

        {/* ------------------------------------------------------------------
            Measured outcomes, credited and linked.
        ------------------------------------------------------------------ */}
        {cells.length > 0 && (
          <div
            className="mt-10 border-t pt-8 sm:mt-12 sm:pt-10 md:mt-14"
            style={{ borderColor: "var(--border-color)" }}
          >
            <h2 id="outcomes-heading" className="sr-only">
              Selected outcomes
            </h2>

            {/* Column count follows the number of outcomes, so the row always
                fills. The fixed `lg:grid-cols-3` left an orphan cell under a
                full-width hairline at any count that was not a multiple of
                three — and the count is the number of case studies carrying a
                highlighted result, which changes as work is added. Capped at
                four: beyond that the figures get too narrow to read. */}
            <ul
              aria-labelledby="outcomes-heading"
              className={`grid gap-7 sm:gap-8 lg:gap-12 ${
                cells.length === 1
                  ? ""
                  : cells.length === 2
                    ? "sm:grid-cols-2"
                    : cells.length === 3
                      ? "sm:grid-cols-2 lg:grid-cols-3"
                      : "sm:grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {cells.map(({ metric, project }) => (
                <li
                  key={project.slug + metric.label}
                  // `relative` anchors the stretched link; the rule sits on the
                  // left from lg up, where the items sit side by side.
                  className="relative lg:border-l lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
                  style={{ borderColor: "var(--border-color)" }}
                >
                  <p
                    className="text-4xl font-bold leading-none tracking-tight md:text-5xl"
                    style={{ color: "var(--foreground)" }}
                  >
                    {metric.value}
                  </p>

                  <p
                    className="mt-3 text-base font-medium"
                    style={{ color: "var(--foreground)" }}
                  >
                    {metric.label}
                  </p>

                  {!soleProject && (
                    <p className="mt-4">
                      {/* One link per item, stretched over the whole cell. Its
                          accessible name names the outcome as well as the client,
                          so it still makes sense read out of context. */}
                      <Link
                        href={`/portfolio/${project.slug}`}
                        aria-label={`${metric.value} ${metric.label} — read the ${project.client} case study`}
                        className={`${focusRing} inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold after:absolute after:inset-0 after:content-['']`}
                        style={{ color: "var(--brand-blue-text)" }}
                      >
                        {project.client}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </p>
                  )}
                </li>
              ))}
            </ul>

            {/* The single credit for a single-client strip. */}
            {soleProject && (
              <p className="mt-8">
                <Link
                  href={`/portfolio/${soleProject.slug}`}
                  className={`${focusRing} inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold hover:underline`}
                  style={{ color: "var(--brand-blue-text)" }}
                >
                  Read the {soleProject.client} case study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
