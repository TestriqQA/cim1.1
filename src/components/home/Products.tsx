import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SECTION, SectionHead, WRAP } from "@/components/redesign/Section";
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
      className={`${SECTION} scroll-mt-20 bg-(--rd-bg)`}
    >
      <div className={WRAP}>
        <SectionHead
          label="Built by Cinute InfoMedia"
          title="Our Products"
          titleId="home-products-heading"
          intro="AI software we design, build and run ourselves, made for people who manage social media every day."
        />
        <ul className="border-t border-(--rd-line)">
          {listedProducts.map((product) => {
            const siteUrl = product.externalUrl ?? product.extensionUrl;
            const siteLabel = product.externalUrl
              ? `Visit ${product.name}`
              : "Add to Chrome";

            return (
              <li
                key={product.slug}
                className="flex flex-col gap-5 border-b border-(--rd-line) py-7 md:flex-row md:items-center md:gap-10 md:py-9"
              >
                <div className="flex min-w-0 flex-1 items-start gap-4 sm:gap-6">
                  {/* Decorative: the product name is the next element. */}
                  <Image
                    src={product.logo}
                    alt=""
                    width={64}
                    height={64}
                    unoptimized
                    className="h-14 w-14 shrink-0 rounded-lg sm:h-16 sm:w-16"
                  />
                  <div className="min-w-0">
                    <h3 className="text-[1.375rem] lg:text-[1.75rem]">
                      <Link href={`/products/${product.slug}`} className="underline-offset-4 hover:underline">
                        {product.name}
                      </Link>
                    </h3>
                    <p className="mt-2 max-w-[68ch] text-(--rd-muted)">
                      {product.shortDescription ?? product.description}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-col gap-2 sm:flex-row md:w-56 md:flex-col">
                  {siteUrl && (
                    <a href={siteUrl} target="_blank" rel="noopener noreferrer" className="rd-btn rd-btn-brand">
                      <span>
                        {siteLabel}
                        {!product.externalUrl && (
                          <span className="sr-only">: {product.name}</span>
                        )}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </span>
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                  )}
                  <Link href={`/products/${product.slug}`} className="rd-btn rd-btn-plain">
                    <span>
                      Learn more<span className="sr-only"> about {product.name}</span>
                    </span>
                    <ArrowRight size={17} aria-hidden="true" />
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
