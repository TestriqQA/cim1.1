import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { ourServices, quickLinks, serviceCategories } from "@/components/footerLinks";
import { FacebookLogo, InstagramLogo, LinkedInLogo, TwitterX } from "@/components/Icons";

const text = "text-[#d3cedd]";
const link = `inline-flex min-h-8 items-center py-1 text-[0.9375rem] leading-snug ${text} underline-offset-4 hover:text-white hover:underline`;
const rule = "border-[#3b3447]";

const SOCIAL = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/cinute-infomedia/", icon: LinkedInLogo },
  { name: "Instagram", href: "https://www.instagram.com/cinuteinfomedia/", icon: InstagramLogo },
  { name: "X (Twitter)", href: "https://x.com/cinuteinfomedia", icon: TwitterX },
  { name: "Facebook", href: "https://www.facebook.com/cinuteinfomedia/", icon: FacebookLogo },
];

function Links({ title, links }: { title: string; links: { name: string; href: string }[] }) {
  return (
    <div>
      <h3 className="mb-3 text-lg">{title}</h3>
      <ul>
        {links.map((l) => (
          <li key={l.name}><Link href={l.href} className={link}>{l.name}</Link></li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteFooter() {
  return (
    <footer className="bg-(--rd-footer) text-white">
      <div className="mx-auto px-6 md:px-12 xl:px-16">
        <div className="grid gap-x-12 gap-y-10 py-12 md:grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr_1.2fr] lg:gap-x-8 lg:py-16 xl:grid-cols-4 xl:gap-x-12">
          <div>
            <Link href="/" className="inline-block">
              <Image src="/images/CIM-LOGO-White.png" alt="CIM Logo" width={1235} height={512} sizes="180px" className="h-[70px] w-auto" />
            </Link>
            <p className={`mt-5 max-w-[42ch] text-[0.9375rem] ${text}`}>
              Empowering businesses with cutting-edge digital solutions. From web design to AI automation, we are your partner in growth.
            </p>
            <div className="mt-5 flex gap-2">
              {SOCIAL.map(({ name, href, icon: Icon }) => (
                <Link
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Cinute InfoMedia on ${name} (opens in a new tab)`}
                  className={`grid size-11 place-items-center rounded-md border ${rule} hover:border-(--rd-cta) hover:text-(--rd-cta)`}
                >
                  <Icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          <Links title="Our Services" links={ourServices} />
          <Links title="Quick Links" links={quickLinks} />

          <div>
            <h3 className="mb-3 text-lg">Get In Touch</h3>
            <ul>
              <li><a href="mailto:contact@cinuteinfomedia.com" className={link}>contact@cinuteinfomedia.com</a></li>
              <li><a href="tel:+919004988859" className={link}>+91 9004988859</a></li>
              <li><a href="tel:+917700995410" className={link}>+91 7700995410</a></li>
              <li className={`mt-2 text-[0.9375rem] ${text}`}>
                Registered address: Shop No. 3, 2nd Floor, Ashley Tower, St Jalaram Bapa Marg, Near HDFC Bank, Mira Road East, Mira Bhayandar, Thane, Maharashtra 401107, India
              </li>
            </ul>
            <Link href="/contact" className="rd-btn mt-6">Start Your Project</Link>
          </div>
        </div>

        <div className={`border-t py-10 ${rule}`}>
          <div className="hidden gap-8 md:grid md:grid-cols-3 lg:grid-cols-6 lg:gap-6">
            {serviceCategories.map((category) => (
              <div key={category.title}>
                <Link href={category.href} className="mb-2 inline-flex min-h-8 items-center font-semibold underline-offset-4 hover:underline">
                  {category.title}
                </Link>
                <ul>
                  {category.items.map((l) => (
                    <li key={l.name}><Link href={l.href} className={link}>{l.name}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className={`border-t md:hidden ${rule}`}>
            {serviceCategories.map((category) => (
              <details key={category.title} name="footer-services" className={`group border-b ${rule}`}>
                <summary className="flex min-h-12 list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
                  {category.title}
                  <ChevronDown size={18} aria-hidden="true" className="group-open:rotate-180" />
                </summary>
                <ul className="pb-4">
                  <li><Link href={category.href} className={`${link} font-semibold text-(--rd-cta)`}>View All {category.title} →</Link></li>
                  {category.items.map((l) => (
                    <li key={l.name}><Link href={l.href} className={link}>{l.name}</Link></li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>

        <div className={`flex flex-col items-center justify-between gap-3 border-t py-6 text-sm lg:flex-row ${rule} ${text}`}>
          <p>© {new Date().getFullYear()} Cinute InfoMedia. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4">
            <Link href="/privacy-policy" className="py-1.5 underline-offset-4 hover:underline">Privacy Policy</Link>
            <span aria-hidden="true">|</span>
            <Link href="/terms-of-service" className="py-1.5 underline-offset-4 hover:underline">Terms of Service</Link>
            <span aria-hidden="true">|</span>
            <Link href="/cookies-policy" className="py-1.5 underline-offset-4 hover:underline">Cookies Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
