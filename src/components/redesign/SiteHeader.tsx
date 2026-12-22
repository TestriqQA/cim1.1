"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { ChevronDown, Menu, Monitor, Moon, Sun, X } from "lucide-react";
import { getServiceSlug, products, services } from "@/components/navLinks";

const LINKS = {
  home: { name: "Home", href: "/" },
  team: { name: "Our Team", href: "/our-team" },
  portfolio: { name: "Portfolio", href: "/portfolio" },
  blog: { name: "Blog", href: "/blog" },
  about: { name: "About", href: "/about" },
  careers: { name: "Careers", href: "/careers" },
  contact: { name: "Contact", href: "/contact" },
};

const THEMES = [
  { name: "Light", value: "light", icon: Sun },
  { name: "Dark", value: "dark", icon: Moon },
  { name: "System", value: "system", icon: Monitor },
];

const item =
  "flex min-h-11 items-center gap-1 whitespace-nowrap rounded-md px-1.5 text-sm font-semibold hover:bg-(--rd-tint) xl:px-2.5 xl:text-[0.9375rem]";
const mobileItem =
  "flex min-h-11 w-full items-center justify-between rounded-md px-3 font-semibold hover:bg-(--rd-tint)";
const panel =
  "absolute top-full z-10 mt-2 rounded-lg border border-(--rd-line) bg-(--rd-surface) shadow-[0_16px_40px_rgb(17_12_26/0.18)]";

type Panel = "services" | "products" | "theme" | null;

export default function SiteHeader() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState<Panel>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!open && !menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const id = open ? `${open}-button` : "menu-button";
      headerRef.current?.querySelector<HTMLElement>(`[data-id="${id}"]`)?.focus();
      setOpen(null);
      setMenuOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!(e.target as Element).closest?.("[data-panel]")) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, menuOpen]);

  const closeAll = () => {
    setOpen(null);
    setMenuOpen(false);
  };

  // The menus open on hover, as on the current site, and on click or keyboard.
  const hover = (name: Panel) => ({
    "data-panel": "",
    className: "relative",
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      window.clearTimeout(closeTimer.current);
      setOpen(name);
    },
    onPointerLeave: (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      closeTimer.current = window.setTimeout(() => setOpen(null), 150);
    },
    onBlur: (e: React.FocusEvent) => {
      if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(null);
    },
  });
  const trigger = (name: "services" | "products") => ({
    type: "button" as const,
    "data-id": `${name}-button`,
    "aria-expanded": open === name,
    "aria-controls": `${name}-menu`,
    // A mouse click follows the hover that already opened the menu, so it must
    // not close it again. Keyboard (detail 0) and touch clicks toggle.
    onClick: (e: React.MouseEvent) => {
      const mouse = e.detail > 0 && window.matchMedia("(hover: hover)").matches;
      setOpen(mouse || open !== name ? name : null);
    },
  });

  const plain = (link: { name: string; href: string }) => (
    <Link
      key={link.href}
      href={link.href}
      aria-current={link.href === pathname ? "page" : undefined}
      className={`${item} aria-[current]:text-(--rd-brand-text)`}
    >
      {link.name}
    </Link>
  );
  const mobilePlain = (link: { name: string; href: string }) => (
    <Link key={link.href} href={link.href} onClick={closeAll} className={mobileItem}>{link.name}</Link>
  );

  return (
    <header ref={headerRef} className="sticky top-0 z-[150] border-b border-(--rd-line) bg-(--rd-surface)">
      <div className="mx-auto flex h-16 items-center justify-between gap-2 px-4 sm:px-6 md:px-12 lg:h-[72px] xl:px-16">
        <Link href="/" className="shrink-0">
          <Image src="/images/CIM-LOGO-Black.png" alt="CIM Logo" width={1235} height={512} sizes="140px" loading="eager" className="h-[46px] w-auto lg:h-[50px] [[data-theme=dark]_&]:hidden" />
          <Image src="/images/CIM-LOGO-White.png" alt="CIM Logo" width={1235} height={512} sizes="140px" className="hidden h-[46px] w-auto lg:h-[50px] [[data-theme=dark]_&]:block" />
        </Link>

        <nav aria-label="Main" className="hidden items-center lg:flex">
          {plain(LINKS.home)}
          {plain(LINKS.team)}

          <div {...hover("services")}>
            <button {...trigger("services")} className={item}>
              Services
              <ChevronDown size={16} aria-hidden="true" className={open === "services" ? "rotate-180" : ""} />
            </button>
            <div id="services-menu" hidden={open !== "services"} className={`${panel} left-1/2 w-[min(58rem,calc(100vw-3rem))] -translate-x-[35%] p-4`}>
              <ul className="grid grid-cols-3 gap-1">
                {services.map((s) => (
                  <li key={s.title}>
                    <Link href={`/services/${getServiceSlug(s.title)}`} onClick={closeAll} className="block h-full rounded-md px-3 py-3 leading-snug hover:bg-(--rd-tint)">
                      <span className="block font-semibold">{s.title}</span>
                      <span className="mt-1 block text-sm text-(--rd-muted)">{s.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex items-center justify-between gap-6 border-t border-(--rd-line) px-3 pt-4 pb-1">
                <div className="leading-snug">
                  <p className="font-semibold">Not sure which service you need?</p>
                  <p className="mt-1 text-sm text-(--rd-muted)">Let&apos;s discuss your project and find the perfect solution</p>
                </div>
                <Link href="/contact" onClick={closeAll} className="rd-btn rd-btn-brand shrink-0">Schedule Consultation</Link>
              </div>
            </div>
          </div>

          {plain(LINKS.portfolio)}

          <div {...hover("products")}>
            <button {...trigger("products")} className={item}>
              Products
              <ChevronDown size={16} aria-hidden="true" className={open === "products" ? "rotate-180" : ""} />
            </button>
            <ul id="products-menu" hidden={open !== "products"} className={`${panel} left-0 w-80 p-2`}>
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`} onClick={closeAll} className="flex items-center gap-3 rounded-md p-3 leading-snug hover:bg-(--rd-tint)">
                    <Image src={p.logo} alt="" width={44} height={44} unoptimized className="h-11 w-11 shrink-0 rounded-md" />
                    <span>
                      <span className="block font-semibold">{p.title}</span>
                      <span className="mt-0.5 block text-sm text-(--rd-muted)">{p.description}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {[LINKS.blog, LINKS.about, LINKS.careers, LINKS.contact].map(plain)}
        </nav>

        <div className="flex items-center gap-1">
          <div data-panel="" className="relative">
            <button
              type="button"
              data-id="theme-button"
              aria-label="Theme settings"
              aria-expanded={open === "theme"}
              aria-controls="theme-menu"
              className="grid size-11 place-items-center rounded-md hover:bg-(--rd-tint)"
              onClick={() => setOpen(open === "theme" ? null : "theme")}
            >
              <Sun size={20} aria-hidden="true" className="[[data-theme=dark]_&]:hidden" />
              <Moon size={20} aria-hidden="true" className="hidden [[data-theme=dark]_&]:block" />
            </button>
            <ul id="theme-menu" hidden={open !== "theme"} className={`${panel} right-0 w-36 p-1.5`}>
              {THEMES.map(({ name, value, icon: Icon }) => (
                <li key={value}>
                  <button
                    type="button"
                    aria-pressed={open === "theme" && theme === value}
                    className="flex min-h-11 w-full items-center gap-2.5 rounded-md px-3 text-sm font-semibold hover:bg-(--rd-tint) aria-pressed:bg-(--rd-tint)"
                    onClick={() => { setTheme(value); setOpen(null); }}
                  >
                    <Icon size={17} aria-hidden="true" />
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <Link href="/contact" className="rd-btn hidden min-h-11 whitespace-nowrap px-4 lg:inline-flex xl:px-5">Let’s Talk</Link>
          <button
            type="button"
            data-id="menu-button"
            aria-label="Toggle mobile menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="-mr-2 grid size-11 place-items-center rounded-md hover:bg-(--rd-tint) lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-(--rd-line) bg-(--rd-surface) p-4 lg:hidden"
      >
        {mobilePlain(LINKS.home)}
        {mobilePlain(LINKS.team)}
        <details className="group">
          <summary className={`${mobileItem} list-none [&::-webkit-details-marker]:hidden`}>
            Services
            <ChevronDown size={19} aria-hidden="true" className="group-open:rotate-180" />
          </summary>
          <ul className="mb-2 ml-3 border-l border-(--rd-line) pl-2 md:grid md:grid-cols-2">
            {services.map((s) => (
              <li key={s.title}>
                <Link href={`/services/${getServiceSlug(s.title)}`} onClick={closeAll} className="block rounded-md px-3 py-2.5 leading-snug hover:bg-(--rd-tint)">
                  <span className="block font-semibold">{s.title}</span>
                  <span className="mt-0.5 block text-sm text-(--rd-muted)">{s.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </details>
        {mobilePlain(LINKS.portfolio)}
        <details className="group">
          <summary className={`${mobileItem} list-none [&::-webkit-details-marker]:hidden`}>
            Products
            <ChevronDown size={19} aria-hidden="true" className="group-open:rotate-180" />
          </summary>
          <ul className="mb-2 ml-3 border-l border-(--rd-line) pl-2">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} onClick={closeAll} className="flex items-center gap-3 rounded-md px-3 py-2.5 leading-snug hover:bg-(--rd-tint)">
                  <Image src={p.logo} alt="" width={40} height={40} unoptimized className="h-10 w-10 shrink-0 rounded-md" />
                  <span>
                    <span className="block font-semibold">{p.title}</span>
                    <span className="mt-0.5 block text-sm text-(--rd-muted)">{p.description}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </details>
        {[LINKS.blog, LINKS.about, LINKS.careers, LINKS.contact].map(mobilePlain)}
        <Link href="/contact" onClick={closeAll} className="rd-btn mt-3 w-full">Let’s Talk</Link>
      </nav>
    </header>
  );
}
