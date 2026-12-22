// Main service list (matching reference image column 1)
export const ourServices = [
    { name: "Web Design & Development", href: "/services/web-design-development" },
    { name: "Mobile App Development", href: "/services/mobile-app-development" },
    { name: "Social Media Marketing", href: "/services/social-media-marketing-services" },
    { name: "AI Workflows & Automations", href: "/services/ai-workflows-automations-services" },
    { name: "AI-Powered Chatbots", href: "/services/ai-chatbots-services" },
    { name: "Organic Growth & SEO", href: "/services/seo-services" },
    { name: "Performance Marketing", href: "/services/performance-marketing" },
    { name: "Brand Identity & Design", href: "/services/brand-identity-design" },
    { name: "Additional Support Services", href: "/services/additional-support-services" },
];

// Quick Links (matching reference image)
export const quickLinks = [
    { name: "About Us", href: "/about" },
    { name: "Our Team", href: "/our-team" },
    { name: "Careers", href: "/careers" },
    { name: "Our Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Products", href: "/products/chimegenius-ai-pro" },
    { name: "Contact Us", href: "/contact" },
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms of Service", href: "/terms-of-service" },
    // No "CMS Login" link: /cms is the Sanity Studio. A sitewide footer link
    // handed crawlers an editor route on every page; editors reach it directly.
    // The route also now carries X-Robots-Tag: noindex (see next.config.mjs).
];

// Service sub-categories for expanded grid
export const serviceCategories = [
    {
        title: "Web Technologies",
        href: "/services/web-design-development",
        items: [
            { name: "WordPress", href: "/services/web-design-development/wordpress-development-services" },
            { name: "Shopify", href: "/services/web-design-development/shopify-development-services" },
            { name: "Next.js", href: "/services/web-design-development/nextjs-development-services" },
            { name: "React", href: "/services/web-design-development/react-development-services" },
            { name: "TypeScript", href: "/services/web-design-development/typescript-development-services" },
            { name: "Vue.js", href: "/services/web-design-development/vuejs-development-services" },
            { name: "Angular", href: "/services/web-design-development/angular-development-services" },
            { name: "Laravel & PHP", href: "/services/web-design-development/laravel-php" },
            { name: "Node.js", href: "/services/web-design-development/nodejs-backend" },
            { name: "Python & Django", href: "/services/web-design-development/python-django" },
            { name: "Java Spring", href: "/services/web-design-development/java-spring-boot" },
            { name: "Cloud on AWS", href: "/services/web-design-development/aws-development-services" },
            { name: "Astro Framework", href: "/services/web-design-development/astro-framework-services" },
            { name: "Headless CMS", href: "/services/web-design-development/headless-traditional-cms" },
            { name: "Strapi CMS", href: "/services/web-design-development/strapi-headless-cms" },
            { name: "Contentful", href: "/services/web-design-development/contentful-headless-cms" },
            { name: "Drupal CMS", href: "/services/web-design-development/drupal-cms" },
        ],
    },
    {
        title: "Website Types",
        href: "/services/web-design-development",
        items: [
            { name: "E-commerce Stores", href: "/services/web-design-development/ecommerce-development-company" },
            { name: "Business & Corporate", href: "/services/web-design-development/business-corporate" },
            { name: "Landing Pages", href: "/services/web-design-development/landing-pages" },
            { name: "Web Apps & SaaS", href: "/services/web-design-development/saas-development-services" },
            { name: "Blogs & Portals", href: "/services/web-design-development/blog-design-services" },
            { name: "Healthcare", href: "/services/web-design-development/healthcare-portals" },
            { name: "EdTech & LMS", href: "/services/web-design-development/edtech-lms" },
            { name: "FinTech", href: "/services/web-design-development/fintech-solutions" },
            { name: "Real Estate", href: "/services/web-design-development/real-estate-platforms" },
            { name: "Travel & Hospitality", href: "/services/web-design-development/travel-and-hospitality-services" },
            { name: "Entertainment", href: "/services/web-design-development/entertainment-media" },
            { name: "Branding & Identity", href: "/services/web-design-development/branding-services" },
        ],
    },
    {
        title: "App Development",
        href: "/services/mobile-app-development",
        items: [
            { name: "iOS Apps", href: "/services/mobile-app-development/ios-app-development-company" },
            { name: "Android Apps", href: "/services/mobile-app-development/android-app-development-company" },
            { name: "Cross-Platform", href: "/services/mobile-app-development/cross-platform-app-development-company" },
            { name: "Enterprise", href: "/services/mobile-app-development/enterprise-application-development-services" },
            { name: "Hybrid Apps", href: "/services/mobile-app-development/hybrid-app-development-services" },
            { name: "HarmonyOS", href: "/services/mobile-app-development/harmonyos-app-development-services" },
        ],
    },
    {
        title: "SEO & Growth",
        href: "/services/seo-services",
        items: [
            { name: "Technical SEO", href: "/services/seo-services/technical-seo-services" },
            { name: "On-Page SEO", href: "/services/seo-services/on-page-seo-services" },
            { name: "Local SEO", href: "/services/seo-services/local-seo-services" },
            { name: "Content SEO", href: "/services/seo-services/seo-content-writing-services" },
            { name: "eCommerce SEO", href: "/services/seo-services/ecommerce-seo-services" },
            { name: "Link Building", href: "/services/seo-services/link-building" },
        ],
    },
    {
        title: "Paid Advertising",
        href: "/services/performance-marketing",
        items: [
            { name: "Google Ads", href: "/services/performance-marketing/google-ads" },
            { name: "Meta Ads", href: "/services/performance-marketing/meta-ads" },
            { name: "LinkedIn Ads", href: "/services/performance-marketing/linkedin-ads" },
            { name: "Amazon Ads", href: "/services/performance-marketing/amazon-ads" },
            { name: "TikTok Ads", href: "/services/performance-marketing/tiktok-ads" },
            { name: "Microsoft Ads", href: "/services/performance-marketing/microsoft-ads" },
            { name: "X Ads", href: "/services/performance-marketing/x-ads" },
            { name: "YouTube Ads", href: "/services/performance-marketing/youtube-ads" },
        ],
    },
    {
        title: "Social Media",
        href: "/services/social-media-marketing-services",
        items: [
            { name: "Facebook Marketing", href: "/services/social-media-marketing-services/facebook-marketing-services" },
            { name: "Instagram Marketing", href: "/services/social-media-marketing-services/instagram-marketing-services" },
            { name: "LinkedIn Marketing", href: "/services/social-media-marketing-services/linkedin-marketing-services" },
            { name: "Pinterest Marketing", href: "/services/social-media-marketing-services/pinterest-marketing" },
            { name: "Twitter Ads Management", href: "/services/social-media-marketing-services/twitter-ads-management" },
            { name: "YouTube Marketing", href: "/services/social-media-marketing-services/video-marketing-agency" },
        ],
    },
];
