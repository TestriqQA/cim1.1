import { MetadataRoute } from "next";
import fs from "fs";
import path from "path";
import { client } from "@/sanity/lib/client";
import { allPostsQuery, categoriesQuery } from "@/sanity/lib/queries";
import { listedProducts, isProductListed } from "@/data/products";
import { productPrivacyPolicies } from "@/data/productPrivacy";
import { productSupportData } from "@/data/productSupport";
import { clientProjects } from "@/data/portfolio";
import { NOINDEX_CATEGORIES } from "@/lib/metadata";

// ISR: regenerate the sitemap periodically so newly-published Sanity blog posts
// appear without a full redeploy. Uses the public read client (no token).
export const revalidate = 3600; // T2: a new post reaches the sitemap within about an hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.cinuteinfomedia.com";

  // Floor date for pages without a better one (blog index before any post,
  // categories with no post). Real pages carry their own date below.
  const staticLastModified = "2026-09-27T00:00:00.000Z";
  // lastmod = the page's last real content change, from git history (SEO check,
  // 9 Dec 2026: every core page still said 27 Sep). Footer-only edits don't count.
  // Update the date when you change that page's own content.
  const d = (day: string) => `${day}T00:00:00.000Z`;

  // Service routes used to take lastmod from page.tsx mtime. Git does not store
  // mtimes and Vercel normalises them to a fixed build constant (epoch 1540000000
  // = 2018-10-20T01:46:40Z), so all 59 /services/ URLs advertised that false date.
  // Bump this when service page content actually changes.
  // 2026-11-18: every service page gained the Related services block, plus new
  // titles/H1s on the priority pages (SEO 4-week plan, P1).
  // 2026-12-09: redesigns of 26 Nov-2 Dec, and every service page gained the
  // Related articles block (src/data/serviceBlogLinks.ts).
  const servicesLastModified = "2026-12-09T00:00:00.000Z";
  // Pages published or edited after that date carry their own. Add a line here
  // when you add a service page or change what one says or links to.
  const serviceLastModified: Record<string, string> = {
    // Published 11-25 Dec 2026
    "web-design-development/typescript-development-services": d("2026-12-11"),
    "web-design-development/angular-development-services": d("2026-12-17"),
    "web-design-development/postgresql-development-services": d("2026-12-25"),
    // New links to the PostgreSQL page, 25 Dec 2026
    "web-design-development/aws-development-services": d("2026-12-25"),
    "web-design-development/python-django": d("2026-12-25"),
    // New links to the technology pages, 22 and 25 Dec 2026
    "web-design-development": d("2026-12-25"),
    "web-design-development/react-development-services": d("2026-12-22"),
    "web-design-development/vuejs-development-services": d("2026-12-22"),
    "web-design-development/nextjs-development-services": d("2026-12-22"),
    "web-design-development/nodejs-backend": d("2026-12-25"),
    "web-design-development/saas-development-services": d("2026-12-22"),
    "web-design-development/astro-framework-services": d("2026-12-22"),
    "web-design-development/contentful-headless-cms": d("2026-12-22"),
    "web-design-development/strapi-headless-cms": d("2026-12-25"),
    "mobile-app-development": d("2026-12-22"),
    "mobile-app-development/hybrid-app-development-services": d("2026-12-22"),
  };

  // 1. Static Routes (with realistic, stable lastModified dates)
  const staticRoutes: MetadataRoute.Sitemap = [
    { route: "", priority: 1, changeFrequency: "weekly" as const, lastModified: d("2026-11-27") },
    { route: "/about", priority: 0.8, changeFrequency: "monthly" as const, lastModified: d("2026-11-27") },
    { route: "/our-team", priority: 0.7, changeFrequency: "monthly" as const, lastModified: d("2026-12-04") },
    { route: "/contact", priority: 0.8, changeFrequency: "monthly" as const, lastModified: d("2026-12-04") },
    {
      route: "/get-in-touch",
      priority: 0.7,
      changeFrequency: "monthly" as const,
      lastModified: d("2026-11-20"),
    },
    { route: "/blog", priority: 0.9, changeFrequency: "daily" as const, lastModified: staticLastModified }, // set to the newest post below
    // /blog/categories is noindex, follow (thin listing page), so not listed.
    { route: "/services", priority: 0.9, changeFrequency: "monthly" as const, lastModified: d("2026-11-27") },
    { route: "/portfolio", priority: 0.8, changeFrequency: "monthly" as const, lastModified: d("2026-11-18") },
    { route: "/careers", priority: 0.7, changeFrequency: "weekly" as const, lastModified: d("2026-11-17") },
    {
      route: "/privacy-policy",
      priority: 0.3,
      changeFrequency: "yearly" as const,
      lastModified: d("2026-12-04"),
    },
    {
      route: "/terms-of-service",
      priority: 0.3,
      changeFrequency: "yearly" as const,
      lastModified: d("2026-12-04"),
    },
    {
      route: "/cookies-policy",
      priority: 0.3,
      changeFrequency: "yearly" as const,
      lastModified: d("2026-12-04"),
    },
  ].map((item) => ({
    url: `${baseUrl}${item.route}`,
    lastModified: item.lastModified,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));

  // 2. Dynamic Service Routes (Recursive Crawler with file mtime)
  const servicesPath = path.join(process.cwd(), "src/app/services");
  const serviceRoutes: MetadataRoute.Sitemap = [];

  function crawlServices(currentPath: string, routePrefix: string) {
    if (!fs.existsSync(currentPath)) return;

    const items = fs.readdirSync(currentPath);
    items.forEach((item) => {
      const fullPath = path.join(currentPath, item);
      const relativeRoute = path.join(routePrefix, item).replace(/\\/g, "/");

      if (fs.statSync(fullPath).isDirectory()) {
        const pagePath = path.join(fullPath, "page.tsx");
        // If it's a directory with a page.tsx, add to sitemap
        if (fs.existsSync(pagePath)) {
          // Tiered priority by depth: hub (0.9) > sub-service (0.8) > deeper (0.7)
          const depth = relativeRoute.split("/").length;
          const servicePriority = depth <= 1 ? 0.9 : depth === 2 ? 0.8 : 0.7;
          serviceRoutes.push({
            url: `${baseUrl}/services/${relativeRoute}`,
            lastModified: serviceLastModified[relativeRoute] ?? servicesLastModified,
            changeFrequency: "weekly" as const,
            priority: servicePriority,
          });
        }
        // Recurse into subdirectories
        crawlServices(fullPath, relativeRoute);
      }
    });
  }

  crawlServices(servicesPath, "");

  // Fetch data from Sanity
  let blogPostRoutes: MetadataRoute.Sitemap = [];
  let blogCategoryRoutes: MetadataRoute.Sitemap = [];
  // I-3: author archives are noindex,follow -> intentionally excluded from sitemap.

  try {
    const [posts, categories] = await Promise.all([
      client.fetch(allPostsQuery),
      client.fetch(categoriesQuery),
    ]);

    // 3. Dynamic Blog Routes. lastmod is the post's last real edit: the
    // editor's schema.dateModified ("Date modified" in Sanity), else the publish
    // date, and never earlier than publishedAt. Sanity's _updatedAt is not used:
    // any save bumps it, so the 18-19 Nov 2026 metadata and link edits marked
    // 56 articles as updated. Same rule as the BlogPosting dateModified in
    // lib/schema.ts, so the two always agree.
    const postLastModified = (post: any): string => {
      const published = new Date(post.publishedAt).getTime();
      const edited = new Date(post.schema?.dateModified || post.publishedAt).getTime();
      return new Date(Number.isNaN(edited) ? published : Math.max(published, edited)).toISOString();
    };

    blogPostRoutes = posts.map((post: any) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: postLastModified(post),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

    // A category page and the /blog index list posts, so they change whenever
    // one of their posts does: use the newest post date they show.
    const latestByCategory = new Map<string, string>();
    let latestPost = staticLastModified;
    for (const post of posts) {
      const lastModified = postLastModified(post);
      if (lastModified > latestPost) latestPost = lastModified;
      const categoryId = post.category?._id;
      if (categoryId && lastModified > (latestByCategory.get(categoryId) || "")) {
        latestByCategory.set(categoryId, lastModified);
      }
    }
    const blogIndex = staticRoutes.find((r) => r.url === `${baseUrl}/blog`);
    if (blogIndex) blogIndex.lastModified = latestPost;

    // 4. Dynamic Category Routes
    // noindex categories (see NOINDEX_CATEGORIES) stay out of the sitemap.
    blogCategoryRoutes = categories.filter((cat: { slug: string }) => !NOINDEX_CATEGORIES.includes(cat.slug)).map((cat: any) => ({
      url: `${baseUrl}/blog/category/${cat.slug}`,
      lastModified: latestByCategory.get(cat._id) || staticLastModified,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }));

    // 5. Author routes intentionally omitted (noindex,follow — see I-3).
  } catch (error) {
    // Fail instead of publishing a sitemap without the blog: Next.js then keeps
    // serving the last good one and tries again on the next request.
    console.error("Sitemap not refreshed, Sanity did not answer.", error);
    throw error;
  }

  // 6. Product Routes — only products still reachable from the site. The three
  // withdrawn in Oct 2026 were previously still listed here with no internal
  // link pointing at them, which is the definition of an orphan URL.
  const productRoutes: MetadataRoute.Sitemap = listedProducts.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: d("2026-12-16"),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // 7. Product Privacy Policy Routes
  // The withdrawn products keep their copy in src/data but their routes 301 to
  // the live product (see next.config.mjs), so only listed slugs are canonical.
  const productPrivacyRoutes: MetadataRoute.Sitemap = productPrivacyPolicies
    .filter((policy) => isProductListed(policy.slug))
    .map((policy) => ({
      url: `${baseUrl}/products/${policy.slug}/privacy-policy`,
      lastModified: d("2026-12-04"),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    }));

  // 8. Product Support Routes — same canonical filter as the privacy routes.
  const productSupportRoutes: MetadataRoute.Sitemap = productSupportData
    .filter((support) => isProductListed(support.slug))
    .map((support) => ({
      url: `${baseUrl}/products/${support.slug}/support`,
      lastModified: d("2026-11-19"),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    }));

  // 9. Portfolio Case Study Routes (the /portfolio hub itself is a static route)
  const portfolioRoutes: MetadataRoute.Sitemap = clientProjects.map(
    (project) => ({
      url: `${baseUrl}/portfolio/${project.slug}`,
      lastModified: d("2026-11-18"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }),
  );

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...productRoutes,
    ...productPrivacyRoutes,
    ...productSupportRoutes,
    ...portfolioRoutes,
    ...blogPostRoutes,
    ...blogCategoryRoutes,
  ];
}
