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
        <ul className="grid gap-4 md:gap-6 lg:grid-cols-2">
          {listedProducts.map((product, i) => {
            const siteUrl = product.externalUrl ?? product.extensionUrl;
            const siteLabel = product.externalUrl
              ? `Visit ${product.name}`
              : "Add to Chrome";

            return (
              <li
                key={product.slug}
                className={`flex flex-col rounded-lg p-6 sm:p-9 lg:min-h-[30rem] lg:p-11 ${i % 2 ? "bg-(--rd-tint)" : "rd-on-brand bg-[#17121f] text-white"}`}
              >
                {/* Decorative: the product name is the next element. */}
                <Image
                  src={product.logo}
                  alt=""
                  width={128}
                  height={128}
                  unoptimized
                  className="h-24 w-24 rounded-lg lg:h-32 lg:w-32"
                />
                <h3 className="mt-8 text-[2rem] lg:mt-auto lg:pt-8 lg:text-[3rem]">
                  <Link href={`/products/${product.slug}`} className="underline-offset-4 hover:underline">
                    {product.name}
                  </Link>
                </h3>
                <p className={`mt-3 max-w-[56ch] ${i % 2 ? "text-(--rd-muted)" : "text-[#d3cedd]"}`}>
                  {product.shortDescription ?? product.description}
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  {siteUrl && (
                    <a href={siteUrl} target="_blank" rel="noopener noreferrer" className={`rd-btn sm:whitespace-nowrap ${i % 2 ? "rd-btn-brand" : ""}`}>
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
                  <Link href={`/products/${product.slug}`} className={`rd-btn sm:whitespace-nowrap ${i % 2 ? "rd-btn-plain" : "rd-btn-line"}`}>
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
