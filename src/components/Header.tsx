"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { t } from "@/lib/copy";
import { localeFromPath } from "@/lib/i18n";
import { site } from "@/lib/site";

const links = [
  { href: "/services", esHref: "/es/servicios", label: "Services", labelEs: "Servicios" },
  { href: "/reviews", esHref: "/reviews", label: "Reviews", labelEs: "Reseñas" },
  { href: "/about", esHref: "/es/nosotros", label: "About", labelEs: "Nosotros" },
  { href: "/contact", esHref: "/es/contacto", label: "Contact", labelEs: "Contacto" },
] as const;

export function Header() {
  const pathname = usePathname() || "/";
  const locale = localeFromPath(pathname);
  const copy = t(locale);
  const [open, setOpen] = useState(false);
  const homeHref = locale === "es" ? "/es" : "/";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header sticky top-0 z-50">
      <div className="wrap sun-header">
        <Link href={homeHref} className="brand-wordmark no-underline" onClick={() => setOpen(false)}>
          Doctor Yachts
        </Link>

        <nav className="sun-header__nav" aria-label={copy.nav.mainNav}>
          {links.map((link) => {
            const href = locale === "es" ? link.esHref : link.href;
            const active = pathname === href || (href !== "/reviews" && pathname.startsWith(`${href}/`));
            return (
              <Link key={link.href} href={href} className={`site-header__link${active ? " is-active" : ""}`}>
                {locale === "es" ? link.labelEs : link.label}
              </Link>
            );
          })}
          <LanguageSwitch locale={locale} />
          <a className="btn sun-header__call" href={site.phoneHref}>
            Call {site.phone}
          </a>
        </nav>

        <div className="sun-header__mobile">
          <LanguageSwitch locale={locale} />
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? copy.nav.close : copy.nav.menu}
          >
            {open ? copy.nav.close : copy.nav.menu}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="site-header__menu lg:hidden">
          <nav className="wrap flex flex-col py-2" aria-label={copy.nav.mobileNav}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={locale === "es" ? link.esHref : link.href}
                onClick={() => setOpen(false)}
                className="site-header__item flex min-h-12 items-center no-underline"
              >
                {locale === "es" ? link.labelEs : link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
