// Menu entries shared by the current header (Navbar.tsx) and the redesigned one
// (redesign/SiteHeader.tsx). Kept apart from both, so that a page using one
// header does not download the code of the other.
export const services = [
  { title: "Web Design & Development", description: "Custom websites that drive results" },
  { title: "Mobile App Development", description: "Native & cross-platform solutions" },
  { title: "Social Media Marketing", description: "Engage and grow your audience" },
  { title: "AI Workflows & Automations", description: "Streamline your operations" },
  { title: "AI-Powered Chatbots", description: "Intelligent customer support" },
  { title: "Organic Growth & SEO", description: "Rank higher, reach more" },
  { title: "Performance Marketing", description: "Data-driven ad campaigns" },
  { title: "Brand Identity & Design", description: "Stand out with unique branding" },
  { title: "Additional Support Services", description: "Ongoing assistance & maintenance" },
];

// Helper function to get correct slug for services
export const getServiceSlug = (title: string) => {
  if (title === "Social Media Marketing") {
    return "social-media-marketing-services";
  }
  if (title === "Facebook Marketing") {
    return "facebook-marketing-services";
  }
  if (title === "AI Workflows & Automations") {
    return "ai-workflows-automations-services";
  }
  if (title === "AI-Powered Chatbots") {
    return "ai-chatbots-services";
  }
  if (title === "Organic Growth & SEO") {
    return "seo-services";
  }
  return title.toLowerCase().replace(/[&\s]+/g, "-");
};

// Products dropdown (mirrors the `services` structure). Local to the Navbar and
// deliberately NOT imported from data/products.ts — the dropdown needs a short
// label and a logo, neither of which the product records carry. Feeds four
// render sites: the desktop dropdown, the mobile accordion, the sr-only crawl
// nav, and the pre-hydration crawl nav in the `!mounted` branch. Keep in sync
// with data/products.ts when a product is added or removed.
export const products = [
  {
    title: "ChimeGenius AI Pro",
    description: "Smart comment & reply generator",
    slug: "chimegenius-ai-pro",
    logo: "/images/chimegenius-ai-pro-logo.svg",
    logoTransparent: false,
  },
  {
    title: "Massthread",
    description: "AI social media planning & publishing",
    slug: "massthread",
    logo: "/images/massthread-logo.svg",
    logoTransparent: true, // no tile behind it, so no tile shadow
  },
  // {
  //   title: "Kruti.io",
  //   description: "AI LinkedIn content platform",
  //   slug: "kruti-io",
  //   logo: "/images/kruti-io-logo.webp",
  // },
  // {
  //   title: "AssetMon",
  //   description: "Multi-tenant IT asset management",
  //   slug: "assetmon",
  //   logo: "/images/assetmon-logo.jpg",
  // },
  // {
  //   title: "TopCareerLive",
  //   description: "Job board for candidates & employers",
  //   slug: "topcareerlive",
  //   logo: "/images/topcareerlive-logo.jpg",
  // },
];
