"use client";

import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
import { TwitterX } from "./Icons";
import { useEffect, useState } from "react";
import { ourServices, quickLinks, serviceCategories } from "./footerLinks";
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin, ChevronDown, ArrowRight } from "lucide-react";

export default function Footer() {
    // Theme
    const { theme, resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [expandedSection, setExpandedSection] = useState<number | null>(null);

    useEffect(() => {
        requestAnimationFrame(() => setMounted(true));
    }, []);

    const currentTheme = theme === "system" ? resolvedTheme : theme;
    const isDark = currentTheme === "dark";
    const year = new Date().getFullYear();

    const toggleSection = (index: number) => {
        setExpandedSection(expandedSection === index ? null : index);
    };

    const styles = {
        footerBg: { backgroundColor: "var(--card-bg)" },
        heading: { color: "var(--foreground)" },
        text: { color: "var(--secondary-text)" },
        link: { color: "var(--secondary-text)" },
        border: { borderColor: "var(--border-color)" },
    } as const;

    // SSR-safe placeholder — includes navigation links for Googlebot crawlability
    if (!mounted) {
        return (
            <footer className="w-full border-t">
                <div className="mx-auto px-6 md:px-12 xl:px-16 py-12">
                    {/* SSR footer links — visible to Googlebot's HTML crawl */}
                    <nav aria-label="Footer navigation">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Our Services</h3>
                                <ul className="space-y-2">
                                    {ourServices.map((service, i) => (
                                        <li key={i}><Link href={service.href} className="text-sm">{service.name}</Link></li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Quick Links</h3>
                                <ul className="space-y-2">
                                    {quickLinks.map((link, i) => (
                                        <li key={i}><Link href={link.href} className="text-sm">{link.name}</Link></li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Service Categories</h3>
                                <ul className="space-y-2">
                                    {serviceCategories.map((category, idx) => (
                                        <li key={idx}>
                                            <Link href={category.href} className="text-sm font-medium">{category.title}</Link>
                                            <ul className="ml-3 mt-1 space-y-1">
                                                {category.items.map((item, i) => (
                                                    <li key={i}><Link href={item.href} className="text-xs">{item.name}</Link></li>
                                                ))}
                                            </ul>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </nav>
                    <div className="mt-8 pt-6 border-t flex flex-wrap gap-4 text-xs">
                        <Link href="/privacy-policy">Privacy Policy</Link>
                        <Link href="/terms-of-service">Terms of Service</Link>
                        <Link href="/cookies-policy">Cookies Policy</Link>
                    </div>
                </div>
            </footer>
        );
    }

    return (
        <footer className="w-full border-t" style={{ ...styles.footerBg, ...styles.border }}>
            <div className="mx-auto px-6 md:px-12 xl:px-16">
                {/* Main Footer Content - 4 Column Layout like reference */}
                <div className="py-12 lg:py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
                        {/* Column 1: Brand (from reference image) */}
                        <div className="lg:col-span-1">
                            <Link href="/" className="inline-block mb-6">
                                <Image
                                    src={isDark ? "/images/CIM-LOGO-White.png" : "/images/CIM-LOGO-Black.png"}
                                    alt="CIM Logo"
                                    height={100}
                                    width={250}
                                    className="h-20 w-auto"
                                />
                            </Link>
                            <p className="text-sm leading-relaxed mb-6" style={styles.text}>
                                Empowering businesses with cutting-edge digital solutions. From web design to AI automation, we are your partner in growth.
                            </p>

                            {/* Social Icons */}
                            <div className="flex items-center gap-4">
                                <Link href="https://www.linkedin.com/company/cinute-infomedia/" target="_blank" rel="noopener noreferrer" aria-label="Cinute InfoMedia on LinkedIn (opens in a new tab)" className="w-12 h-12 rounded-full flex items-center justify-center transition-all bg-[var(--hover-bg)] hover:!bg-[#0A66C2] group">
                                    <Linkedin className="h-6 w-6 group-hover:text-white transition-colors" style={{ color: "var(--foreground)" }} />
                                </Link>
                                <Link href="https://www.instagram.com/cinuteinfomedia/" target="_blank" rel="noopener noreferrer" aria-label="Cinute InfoMedia on Instagram (opens in a new tab)" className="w-12 h-12 rounded-full flex items-center justify-center transition-all bg-[var(--hover-bg)] hover:!bg-[#E1306C] group">
                                    <Instagram className="h-6 w-6 group-hover:text-white transition-colors" style={{ color: "var(--foreground)" }} />
                                </Link>
                                <Link href="https://x.com/cinuteinfomedia" target="_blank" rel="noopener noreferrer" aria-label="Cinute InfoMedia on X (Twitter) (opens in a new tab)" className="w-12 h-12 rounded-full flex items-center justify-center transition-all bg-[var(--hover-bg)] hover:!bg-[#1DA1F2] group">
                                    <TwitterX className="h-6 w-6 group-hover:text-white transition-colors" style={{ color: "var(--foreground)" }} />
                                </Link>
                                <Link href="https://www.facebook.com/cinuteinfomedia/" target="_blank" rel="noopener noreferrer" aria-label="Cinute InfoMedia on Facebook (opens in a new tab)" className="w-12 h-12 rounded-full flex items-center justify-center transition-all bg-[var(--hover-bg)] hover:!bg-[#1877F2] group">
                                    <Facebook className="h-6 w-6 group-hover:text-white transition-colors" style={{ color: "var(--foreground)" }} />
                                </Link>
                            </div>
                        </div>

                        {/* Column 2: Our Services */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-wider mb-6" style={styles.heading}>
                                Our Services
                            </h3>
                            <ul className="space-y-3">
                                {ourServices.map((service, index) => (
                                    <li key={index}>
                                        <Link href={service.href} className="text-sm hover:underline transition-colors" style={styles.link}>
                                            {service.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 3: Quick Links */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-wider mb-6" style={styles.heading}>
                                Quick Links
                            </h3>
                            <ul className="space-y-3">
                                {quickLinks.map((link, index) => (
                                    <li key={index}>
                                        <Link href={link.href} className="text-sm hover:underline transition-colors" style={styles.link}>
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 4: Get In Touch (from reference image) */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-wider mb-6" style={styles.heading}>
                                Get In Touch
                            </h3>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <Mail className="h-5 w-5 mt-0.5 flex-shrink-0" style={{ color: "var(--brand-blue)" }} />
                                    <a href="mailto:contact@cinuteinfomedia.com" className="text-sm hover:underline" style={styles.link}>
                                        contact@cinuteinfomedia.com
                                    </a>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Phone className="h-5 w-5 mt-0.5 flex-shrink-0" style={{ color: "var(--brand-teal)" }} />
                                    <div className="flex flex-col gap-1">
                                        <a href="tel:+919004988859" className="text-sm hover:underline" style={styles.link}>+91 9004988859</a>
                                        <a href="tel:+917700995410" className="text-sm hover:underline" style={styles.link}>+91 7700995410</a>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" style={{ color: "var(--brand-purple)" }} />
                                    <span className="text-sm leading-relaxed" style={styles.text}>
                                        Registered address: Shop No. 3, 2nd Floor, Ashley Tower, St Jalaram Bapa Marg, Near HDFC Bank, Mira Road East, Mira Bhayandar, Thane, Maharashtra 401107, India
                                    </span>
                                </li>
                            </ul>
                            <Link href="/contact" className="mt-6 inline-flex items-center justify-center px-6 py-2.5 rounded-full text-sm font-semibold text-white transition-transform hover:scale-105" style={{ background: "linear-gradient(90deg, var(--brand-blue), var(--brand-teal))" }}>
                                Start Your Project
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Sub-pages Section */}
                <div className="py-10 border-t" style={styles.border}>
                    {/* Desktop: 6-Column Grid */}
                    <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-6 gap-8">
                        {serviceCategories.map((category, idx) => (
                            <div key={idx}>
                                <Link href={category.href} className="text-sm font-bold uppercase tracking-wider mb-4 block hover:underline" style={styles.heading}>
                                    {category.title}
                                </Link>
                                <ul className="space-y-2">
                                    {category.items.map((item, i) => (
                                        <li key={i}>
                                            <Link href={item.href} className="text-sm flex items-center group hover:underline" style={styles.link}>
                                                <ArrowRight className="h-3 w-3 mr-1.5 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Mobile: Accordion */}
                    <div className="md:hidden space-y-2">
                        {serviceCategories.map((category, idx) => (
                            <div key={idx} className="border rounded-lg overflow-hidden" style={styles.border}>
                                <button
                                    onClick={() => toggleSection(idx)}
                                    className="w-full flex items-center justify-between px-4 py-3 text-sm font-bold uppercase tracking-wider"
                                    style={{ ...styles.heading, backgroundColor: expandedSection === idx ? "var(--hover-bg)" : "transparent" }}
                                >
                                    {category.title}
                                    <ChevronDown className={`h-4 w-4 transition-transform ${expandedSection === idx ? "rotate-180" : ""}`} />
                                </button>
                                <div className={`overflow-hidden transition-all duration-300 ${expandedSection === idx ? "max-h-[40rem]" : "max-h-0"}`}>
                                    <ul className="px-4 pb-3 space-y-2">
                                        <li>
                                            <Link href={category.href} className="text-sm font-medium hover:underline" style={{ color: "var(--brand-blue-text)" }}>
                                                View All {category.title} →
                                            </Link>
                                        </li>
                                        {category.items.map((item, i) => (
                                            <li key={i}>
                                                <Link href={item.href} className="text-sm hover:underline" style={styles.link}>
                                                    {item.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="py-6 border-t" style={styles.border}>
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-xs" style={styles.text}>
                            © {year} Cinute InfoMedia. All rights reserved.
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
                            <Link href="/privacy-policy" className="hover:underline" style={styles.link}>Privacy Policy</Link>
                            <span style={styles.text}>|</span>
                            <Link href="/terms-of-service" className="hover:underline" style={styles.link}>Terms of Service</Link>
                            <span style={styles.text}>|</span>
                            <Link href="/cookies-policy" className="hover:underline" style={styles.link}>Cookies Policy</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
