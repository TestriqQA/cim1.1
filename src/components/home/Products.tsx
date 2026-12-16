import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Boxes } from "lucide-react";
import { listedProducts } from "@/data/products";

// Our own products, one row each. Reads `listedProducts`, so a product that is
// withdrawn (UNLISTED_PRODUCT_SLUGS) leaves this section, the navbar's target
// pages and the sitemap together.
//
// The button goes to the product itself: its own site, or its store listing
// for a browser extension. The name and "Learn more" go to our page about it.
export default function Products() {
  return (
    <section
      id="products"
      aria-labelledby="home-products-heading"
      className="py-12 sm:py-16 md:py-20 scroll-mt-20"
      style={{
        backgroundColor: "var(--background)",
        borderTop: "1px solid var(--border-color)",
      }}
    >
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 md:px-12 xl:px-20">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <div
            className="inline-flex items-center gap-2 whitespace-nowrap max-w-full px-3 py-1.5 sm:py-2 mb-4 rounded-full"
            style={{
              backgroundColor: "var(--card-bg)",
              border: "1px solid var(--border-color)",
            }}
          >
            <Boxes
              className="w-4 h-4 flex-shrink-0"
              style={{ color: "var(--brand-yellow)" }}
              aria-hidden="true"
            />
            <span className="text-xs sm:text-sm font-semibold">
              Built by Cinute InfoMedia
            </span>
          </div>
          <h2
            id="home-products-heading"
            className="mb-3 sm:mb-2"
            style={{ fontSize: "clamp(1.75rem, 5vw, 2.5rem)", fontWeight: 900 }}
          >
            Our{" "}
            <span
              style={{
                background:
                  "linear-gradient(90deg, var(--brand-purple), var(--brand-cyan))",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Products
            </span>
          </h2>
          <p
            className="text-[0.9375rem] sm:text-base max-w-[700px] mx-auto"
            style={{ color: "var(--secondary-text)" }}
          >
            AI software we design, build and run ourselves, made for people who
            manage social media every day.
          </p>
        </div>

        <ul className="max-w-5xl mx-auto space-y-4 sm:space-y-5">
          {listedProducts.map((product) => {
            const siteUrl = product.externalUrl ?? product.extensionUrl;
            const siteLabel = product.externalUrl
              ? `Visit ${product.name}`
              : "Add to Chrome";

            return (
              <li
                key={product.slug}
                className="flex flex-col md:flex-row md:items-center gap-5 md:gap-6 p-5 sm:p-6 rounded-2xl border transition-shadow duration-300 hover:shadow-lg"
                style={{
                  backgroundColor: "var(--card-bg)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div className="flex items-start gap-4 sm:gap-5 flex-1 min-w-0">
                  {/* Decorative: the product name is the next element. */}
                  <Image
                    src={product.logo}
                    alt=""
                    width={64}
                    height={64}
                    unoptimized
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <h3 className="text-lg sm:text-xl font-extrabold">
                      <Link
                        href={`/products/${product.slug}`}
                        className="hover:underline"
                      >
                        {product.name}
                      </Link>
                    </h3>
                    <p
                      className="mt-1.5 text-[0.9375rem] sm:text-base leading-relaxed"
                      style={{ color: "var(--secondary-text)" }}
                    >
                      {product.shortDescription ?? product.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col gap-2 md:w-52 flex-shrink-0">
                  {siteUrl && (
                    <a
                      href={siteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
                      style={{ backgroundColor: "var(--brand-blue-btn)" }}
                    >
                      {siteLabel}
                      {!product.externalUrl && (
                        <span className="sr-only">: {product.name}</span>
                      )}
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  )}
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded-full text-sm font-semibold hover:underline"
                    style={{ color: "var(--brand-blue-text)" }}
                  >
                    Learn more
                    <span className="sr-only">about {product.name}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
