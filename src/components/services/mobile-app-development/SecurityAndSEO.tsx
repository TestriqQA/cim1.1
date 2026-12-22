"use client";

import { Lock, Zap, Search, Shield, Server, Gauge, ShieldCheck, UserCheck, Store, Fingerprint, CheckCircle, Rocket } from "lucide-react";
import Link from "next/link";

export default function SecurityAndSEO() {
    const securityPractices = [
        {
            icon: Shield,
            title: <Link href="/services/mobile-app-development/enterprise-application-development-services" className="hover:text-[var(--brand-purple-text)] transition-colors">Data Protection (AES-256, TLS 1.3)</Link>,
            description: "End-to-end AES-256 encryption for data at rest, TLS 1.3 for data in transit, certificate pinning, and secure key storage in Keychain/KeyStore.",
            gradient: "bg-[#4b277a] "
        },
        {
            icon: Fingerprint,
            title: "Authentication (OAuth 2.0, MFA)",
            description: "OAuth 2.0/OpenID Connect, biometric authentication (Face ID, Touch ID), multi-factor authentication (MFA), and secure session management.",
            gradient: "bg-[#4b277a] "
        },
        {
            icon: ShieldCheck,
            title: "Code Security (OWASP Top 10)",
            description: "Code obfuscation, reverse engineering protection, root/jailbreak detection, and regular SAST/DAST scans against OWASP Mobile Top 10.",
            gradient: "bg-[#4b277a] "
        },
        {
            icon: UserCheck,
            title: "Security-First Engineering",
            description: "Regular penetration testing, security audits, vulnerability assessments, and 24/7 monitoring. GDPR, HIPAA, PCI-DSS, and SOC 2-aligned security practices.",
            gradient: "bg-[#4b277a] "
        }
    ];

    const appStoreOptimization = [
        {
            icon: Search,
            title: <Link href="/services/seo-services" className="hover:text-[var(--brand-purple-text)] transition-colors">ASO (Strong Organic Growth)</Link>,
            description: <span>Keyword research, competitor analysis, search volume data, and A/B tested descriptions. Average increase in <Link href="/blog/mastering-seo-organic-growth" className="underline underline-offset-2 hover:text-[var(--brand-purple-text)] transition-colors">organic installs</Link> with top 10 rankings in 90 days.</span>,
            gradient: "bg-[#97288e] "
        },
        {
            icon: Gauge,
            title: "Performance (<2s, 60 FPS)",
            description: "<2s app launch time, 60 FPS animations, <50 MB optimized app size, extensive stability testing. Image optimization (WebP), code splitting, CDN integration.",
            gradient: "bg-[#4b277a] "
        },
        {
            icon: Store,
            title: "Store Listing (40% Higher CVR)",
            description: "High-quality screenshots (5-8 optimized images), demo video (30-60 sec), compelling descriptions, and localization (10+ languages). higher conversion rate.",
            gradient: "bg-[#4b277a] "
        },
        {
            icon: ShieldCheck,
            title: "Compliance & Approval",
            description: "Full adherence to Apple App Store and Google Play Store review guidelines. We handle all submissions, compliance docs, and approval processes.",
            gradient: "bg-[#4b277a] "
        }
    ];

    return (
        <section
            className="relative transition-colors duration-300 py-12 md:py-16 lg:py-20"
            style={{
                backgroundColor: "var(--card-bg)",
                borderColor: "var(--border-color)",
            }}
        >
            {/* Background */}

            <div className="mx-auto px-4 sm:px-6 md:px-12 xl:px-20 relative">
                {/* Section Header */}
                <div className="text-center mb-10 md:mb-12 animate-fadeIn">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4" style={{ color: "var(--foreground)" }}>
                        <span style={{ color: "var(--brand-purple-text)" }}>Security, Performance</span> & App Store Optimization
                    </h2>
                    <p className="text-lg md:text-xl max-w-3xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Enterprise-grade security. Extensively tested apps optimized for maximum app store visibility and strong organic growth.
                    </p>
                </div>

                {/* Two Column Layout */}
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-10 md:mb-12">
                    {/* Security Section */}
                    <div>
                        <h3 className="text-2xl font-bold mb-6 md:mb-8 flex items-center gap-3">
                            <Lock className="w-8 h-8" style={{ color: "var(--brand-purple-text)" }} />
                            <span style={{ color: "var(--foreground)" }}>Security Best Practices</span>
                        </h3>

                        <div className="space-y-6">
                            {securityPractices.map((practice, index) => {
                                const Icon = practice.icon;
                                return (
                                    <div
                                        key={index}
                                        className="group p-6 rounded-2xl border transition-all duration-300 hover:shadow-xl hover:scale-105 cursor-pointer relative overflow-hidden"
                                        style={{
                                            backgroundColor: "var(--card-bg)",
                                            borderColor: "var(--border-color)",
                                        }}
                                    >
                                        {/* Gradient overlay */}
                                        <div
                                            className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 ${practice.gradient}`}
                                        />

                                        <div className="relative z-10 flex items-start gap-4">
                                            <div
                                                className={`flex-shrink-0 w-10 h-10 rounded-lg p-2 mt-1 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 ${practice.gradient}`}
                                            >
                                                <Icon className="w-full h-full text-white" />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="font-semibold mb-1" style={{ color: "var(--foreground)" }}>{practice.title}</h4>
                                                <p className="text-sm" style={{ color: "var(--secondary-text)" }}>
                                                    {practice.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* App Store Optimization Section */}
                    <div>
                        <h3 className="text-2xl font-bold mb-6 md:mb-8 flex items-center gap-3">
                            <Search className="w-8 h-8" style={{ color: "var(--accent-amber-text)" }} />
                            <span style={{ color: "var(--foreground)" }}>App Store Optimization</span>
                        </h3>

                        <div className="space-y-6">
                            {appStoreOptimization.map((item, index) => {
                                const Icon = item.icon;
                                return (
                                    <div
                                        key={index}
                                        className="group p-6 rounded-2xl border transition-all duration-300 hover:shadow-xl hover:scale-105 cursor-pointer relative overflow-hidden"
                                        style={{
                                            backgroundColor: "var(--card-bg)",
                                            borderColor: "var(--border-color)",
                                        }}
                                    >
                                        {/* Gradient overlay */}
                                        <div
                                            className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 ${item.gradient}`}
                                        />

                                        <div className="relative z-10 flex items-start gap-4">
                                            <div
                                                className={`flex-shrink-0 w-10 h-10 rounded-lg p-2 mt-1 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 ${item.gradient}`}
                                            >
                                                <Icon className="w-full h-full text-white" />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="font-semibold mb-1" style={{ color: "var(--foreground)" }}>{item.title}</h4>
                                                <p className="text-sm" style={{ color: "var(--secondary-text)" }}>
                                                    {item.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Security Compliance */}
                <div className="p-6 sm:p-8 rounded-2xl border" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--border-color)" }}>
                    <h3 className="text-2xl font-bold mb-6">Security & Compliance Standards</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
                        {[
                            { standard: "GDPR", description: "Data protection & privacy" },
                            { standard: "CCPA", description: "California privacy rights" },
                            { standard: "ISO 27001", description: "Information security" },
                            { standard: "OWASP", description: "Security standards" },
                            { standard: "PCI DSS", description: "Payment security" },
                            { standard: "HIPAA", description: "Healthcare data" },
                            { standard: "SOC 2", description: "Security controls" },
                            { standard: "SSL/TLS", description: "Data encryption" }
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="group p-4 rounded-xl text-center border transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
                                style={{
                                    backgroundColor: "color-mix(in srgb, var(--brand-purple) 5%, transparent)",
                                    borderColor: "var(--border-color)",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = "color-mix(in srgb, var(--brand-purple) 15%, transparent)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = "color-mix(in srgb, var(--brand-purple) 5%, transparent)";
                                }}
                            >
                                <div className="font-bold text-sm mb-1 transition-colors duration-300" style={{ color: "var(--brand-purple-text)" }}>
                                    {item.standard}
                                </div>
                                <div className="text-xs" style={{ color: "var(--secondary-text)" }}>
                                    {item.description}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Performance Metrics */}
                <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { metric: "< 2s", label: "App Launch Time", gradient: "bg-[#4b277a] " },
                        { metric: "High", label: "Uptime SLA", gradient: "bg-[#4b277a] " },
                        { metric: "< 50MB", label: "Typical App Size", gradient: "bg-[#4b277a] " },
                        { metric: "A+", label: "Security Rating", gradient: "bg-[#4b277a] " }
                    ].map((item, index) => (
                        <div
                            key={index}
                            className="group p-6 rounded-2xl text-center border transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer relative overflow-hidden"
                            style={{
                                backgroundColor: "var(--card-bg)",
                                borderColor: "var(--border-color)",
                            }}
                        >

                            <div className="relative z-10">
                                <div
                                    className="text-3xl font-bold mb-2 transition-all duration-300"
                                    style={{
                                        background: `var(--brand-purple)`,
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                    }}
                                >
                                    {item.metric}
                                </div>
                                <div className="text-sm" style={{ color: "var(--secondary-text)" }}>
                                    {item.label}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}