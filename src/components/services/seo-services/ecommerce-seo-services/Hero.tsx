"use client";

import { ArrowRight, ChevronRight, ShoppingBag, MousePointerClick, Tags, ShoppingBasket, Boxes, Blocks, Store, Cloud, Wrench } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
    // E-commerce SEO Light Blue theme color
    const commerceBlue = "#0EA5E9";

    return (
        <section
            className="relative pt-14 pb-16 transition-colors duration-300 overflow-hidden"
            style={{ backgroundColor: "var(--background)" }}
        >
            {/* Background */}
            <div
                className="absolute inset-0 z-0"
            >
                {/* Grid Pattern */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `linear-gradient(${commerceBlue} 1px, transparent 1px), linear-gradient(90deg, ${commerceBlue} 1px, transparent 1px)`,
                        backgroundSize: "40px 40px",
                    }}
                />
            </div>

            <style jsx>{`
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes float-gentle {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
                .animate-slideUp {
                    animation: slideUp 0.6s ease-out forwards;
                }
                .animate-fadeIn {
                    animation: fadeIn 0.8s ease-out forwards;
                }
                .animate-float-gentle {
                    animation: float-gentle 4s ease-in-out infinite;
                }
                .delay-100 { animation-delay: 0.1s; }
                .delay-200 { animation-delay: 0.2s; }
                .delay-300 { animation-delay: 0.3s; }
                .delay-400 { animation-delay: 0.4s; }
                .delay-500 { animation-delay: 0.5s; }
            `}</style>

            <div className="mx-auto px-6 md:px-12 xl:px-20 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Text Content */}
                    <div className="space-y-8 text-center lg:text-left">
                        {/* Breadcrumbs */}
                        <nav className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 text-sm" style={{ color: "var(--secondary-text)" }}>
                            <Link href="/" className="hover:underline">Home</Link>
                            <ChevronRight className="w-4 h-4" />
                            <Link href="/services" className="hover:underline">Services</Link>
                            <ChevronRight className="w-4 h-4" />
                            <Link href="/services/seo-services" className="hover:underline">SEO</Link>
                            <ChevronRight className="w-4 h-4" />
                            <span style={{ color: "var(--accent-sky-text)" }}>E-commerce SEO</span>
                        </nav>

                        {/* Badge */}
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border shadow-sm animate-fadeIn"
                            style={{
                                backgroundColor: `${commerceBlue}10`,
                                borderColor: `${commerceBlue}30`,
                            }}
                        >
                            <ShoppingBag className="w-4 h-4" style={{ color: "var(--accent-sky-text)" }} />
                            <span className="text-sm font-semibold" style={{ color: "var(--accent-sky-text)" }}>
                                Maximize Online Sales
                            </span>
                        </div>

                        {/* Title */}
                        <h1
                            className="text-4xl md:text-5xl lg:text-5xl font-bold leading-tight animate-slideUp"
                            style={{ color: "var(--foreground)" }}
                        >
                            Turn Traffic Into Revenue With{" "}
                            <span className="relative inline-block" style={{ color: "var(--accent-sky-text)" }}>
                                Ecommerce SEO Services
                                <svg
                                    className="absolute w-full h-3 -bottom-2 left-0 opacity-50"
                                    style={{ color: "var(--accent-sky-text)" }}
                                    viewBox="0 0 100 10"
                                    preserveAspectRatio="none"
                                >
                                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
                                </svg>
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 animate-slideUp delay-100" style={{ color: "var(--secondary-text)" }}>
                            Drive qualified buyers to your product pages with data-driven ecommerce SEO optimization delivering a strong average ROI. significant revenue driven through strategic product page SEO, technical fixes, and conversion-focused strategies.
                        </p>

                        <p className="text-base md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 animate-slideUp delay-100 mt-4" style={{ color: "var(--secondary-text)" }}>
                            We optimize <Link href="/services/web-design-development/shopify-development-services" className="underline underline-offset-2 hover:underline" style={{ color: "var(--accent-sky-text)" }}>Shopify</Link>, Magento, WooCommerce, and BigCommerce stores at scale - fixing roadblocks, implementing schema markup, and targeting high-intent buyer keywords that drive sales.
                        </p>



                        {/* Feature Pills */}
                        {/* Phones: 2 x 2 equal pills; flex row from 640 (Technical SEO set, 30 Nov 2026). */}
                        <div className="grid grid-cols-2 auto-rows-fr gap-2 sm:flex sm:flex-wrap sm:justify-center lg:justify-start sm:gap-3 animate-slideUp delay-200">
                            {[
                                { name: "Product Page SEO", link: "/services/seo-services/on-page-seo-services" },
                                { name: "Shopify SEO", link: "/services/web-design-development/shopify-development-services" },
                                { name: "Magento SEO", link: "/services/web-design-development/ecommerce-development-company" },
                                { name: "Schema Markup", link: "/services/seo-services/technical-seo-services" },
                            ].map((feature, idx) => (
                                <Link
                                    key={idx}
                                    href={feature.link}
                                    className="flex items-center justify-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-md border backdrop-blur-sm transition-all hover:bg-accent/10"
                                    style={{
                                        backgroundColor: "var(--card-bg)",
                                        borderColor: `${commerceBlue}30`
                                    }}
                                >
                                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: commerceBlue }} />
                                    <span className="text-xs sm:text-sm font-medium" style={{ color: "var(--foreground)" }}>{feature.name}</span>
                                </Link>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 animate-slideUp delay-300">
                            <Link
                                href="/contact"
                                className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-white transition-all transform hover:scale-105 hover:shadow-lg"
                                style={{ backgroundColor: "#0369a1" }}
                            >
                                Get Free Store Audit
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Link>

                            <Link
                                href="#process"
                                className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold border transition-all hover:bg-accent"
                                style={{
                                    borderColor: "var(--border-color)",
                                    color: "var(--foreground)"
                                }}
                            >
                                View Our Strategy
                            </Link>
                        </div>

                        {/* Stats: the vague "Strong / Avg. ROI" and "Significant / Revenue
                            Driven" were removed with their dividers (Technical SEO set,
                            30 Nov 2026: no non-numeric stats). The one concrete figure stays,
                            centred below 1024px and left-aligned beside the visual from 1024. */}
                        <div className="flex items-center justify-center lg:justify-start pt-6 border-t animate-slideUp delay-400" style={{ borderColor: "var(--border-color)" }}>
                            <div className="text-center lg:text-left">
                                <p className="text-xl sm:text-3xl font-bold" style={{ color: "var(--accent-sky-text)" }}>10k+</p>
                                <p className="text-xs sm:text-sm" style={{ color: "var(--secondary-text)" }}>Top Rankings</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Visual */}
                    <div className="relative hidden lg:flex flex-col gap-6 animate-fadeIn delay-500">
                        {/* Main Visual Container */}
                        <div className="relative flex items-center justify-center">
                            <div
                                className="relative w-full max-w-lg aspect-square rounded-3xl overflow-hidden border flex items-center justify-center animate-float-gentle"
                                style={{
                                    borderColor: `${commerceBlue}30`,
                                    backgroundColor: "var(--card-bg)",
                                }}
                            >
                                {/* Hero Image */}
                                <div className="w-[90%] h-[90%] relative flex items-center justify-center">
                                    <Image
                                        src="/images/services-images/web-design-development/ecommerce-stores.svg"
                                        alt="E-commerce SEO"
                                        width={450}
                                        height={450}
                                        className="object-contain"
                                    />
                                </div>

                                {/* Glow and the two decorative rings behind the image (one a
                                    spinning dashed ring) removed (Technical SEO set, 30 Nov 2026). */}
                            </div>

                            {/* Floating Info Card - Bottom Left */}
                            <div
                                className="absolute -bottom-4 -left-4 p-4 rounded-2xl border shadow-xl"
                                style={{
                                    borderColor: "var(--border-color)",
                                    backgroundColor: "var(--card-bg)"
                                }}
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                                        style={{ backgroundColor: `${commerceBlue}15` }}
                                    >
                                        {/* Conversion / CRO = MousePointerClick, as on Our Service
                                            and Why Choose Us (was TrendingUp). */}
                                        <MousePointerClick className="w-6 h-6" style={{ color: "var(--accent-sky-text)" }} />
                                    </div>
                                    <div>
                                        <p className="font-semibold" style={{ color: "var(--foreground)" }}>
                                            Conversion Focus
                                        </p>
                                        <p className="text-sm" style={{ color: "var(--secondary-text)" }}>
                                            CRO Integrated
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Stats Card - Top Right */}
                            <div
                                className="absolute -top-4 -right-4 p-4 rounded-2xl border shadow-xl"
                                style={{
                                    borderColor: "var(--border-color)",
                                    backgroundColor: "var(--card-bg)"
                                }}
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                                        style={{ backgroundColor: `${commerceBlue}15` }}
                                    >
                                        {/* Keywords = Tags, as on the Process keyword step (was Search). */}
                                        <Tags className="w-6 h-6" style={{ color: "var(--accent-sky-text)" }} />
                                    </div>
                                    <div>
                                        <p className="font-semibold" style={{ color: "var(--foreground)" }}>
                                            High Intent
                                        </p>
                                        <p className="text-sm" style={{ color: "var(--secondary-text)" }}>
                                            Buyer Keywords
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Platform Pills */}
                        <div
                            className="p-5 rounded-2xl border mt-4"
                            style={{
                                borderColor: "var(--border-color)",
                                backgroundColor: "var(--card-bg)"
                            }}
                        >
                            <p className="text-sm font-semibold mb-3" style={{ color: "var(--foreground)" }}>
                                Platforms We Optimize
                            </p>
                            {/* Equal icon tiles (Technical SEO set, 30 Nov 2026): 3 per row up
                                to 1535px, all 6 in one row from 1536. Generic icons by what
                                each platform is, the same as on Platform Expertise: Shopify =
                                ShoppingBasket (its logo is a bag; ShoppingBag is the hero
                                pill's icon), Magento = Boxes (large catalogues), WooCommerce =
                                Blocks (a WordPress plugin), BigCommerce = Store, Salesforce
                                (Commerce Cloud) = Cloud, Custom = Wrench (custom-built). */}
                            <div className="grid grid-cols-3 2xl:grid-cols-6 gap-1.5 xl:gap-2">
                                {[
                                    { label: "Shopify", icon: ShoppingBasket },
                                    { label: "Magento", icon: Boxes },
                                    { label: "WooCommerce", icon: Blocks },
                                    { label: "BigCommerce", icon: Store },
                                    { label: "Salesforce", icon: Cloud },
                                    { label: "Custom", icon: Wrench },
                                ].map(({ label, icon: Icon }) => (
                                    <span
                                        key={label}
                                        className="flex flex-col items-center justify-center gap-1.5 px-1 py-2.5 rounded-xl text-[11px] xl:text-xs font-medium leading-tight text-center border"
                                        style={{
                                            borderColor: `${commerceBlue}30`,
                                            backgroundColor: "var(--background)",
                                            color: "var(--secondary-text)"
                                        }}
                                    >
                                        <Icon aria-hidden="true" className="w-4 h-4 flex-shrink-0" style={{ color: "var(--accent-sky-text)" }} />
                                        {label}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
