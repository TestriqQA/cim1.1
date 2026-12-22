import type { Metadata } from "next";
import "./globals.css";
import "@/components/redesign/redesign.css";
import ThemeProviderClient from "@/components/ThemeProviderClient"; // client wrapper
import PageShell from "@/components/redesign/PageShell";
import SiteHeader from "@/components/redesign/SiteHeader";
import SiteFooter from "@/components/redesign/SiteFooter";
import { redesignFonts } from "@/components/redesign/fonts";
import DeferredGoogleAnalytics from "@/components/DeferredGoogleAnalytics";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cinuteinfomedia.com"),
  // Fallback only — every route but /cms (noindex) sets its own metadata. Kept as a
  // plain string, NOT a title.template: all page titles already carry the brand, so a
  // template would render "... | Cinute InfoMedia | Cinute InfoMedia".
  title: "Web Development & Digital Marketing | Cinute InfoMedia",
  description:
    "Cinute InfoMedia builds fast websites and mobile apps and runs SEO, performance marketing and AI automation. Mira Road, Mumbai. Book a free audit.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      {/* Put ThemeProviderClient inside the <body> */}
      <body
        className={`${redesignFonts} antialiased`}
        suppressHydrationWarning
      >
        <ThemeProviderClient>
          <PageShell>
            <SiteHeader />
            {children}
            <SiteFooter />
          </PageShell>
        </ThemeProviderClient>
        <DeferredGoogleAnalytics gaId="G-X378ZPPV30" />
      </body>
    </html>
  );
}
