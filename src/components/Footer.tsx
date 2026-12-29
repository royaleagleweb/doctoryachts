"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeFromPath, pathFor, servicePath } from "@/lib/i18n";
import { site } from "@/lib/site";

const hubs = [
  { href: "/services/marine-engine-repair", es: "marine-engine-repair", label: "Engine Repair", labelEs: "Reparación de motores" },
  { href: "/services/outboard-motor-repair", es: "outboard-motor-repair", label: "Outboard Service", labelEs: "Fuera de borda" },
  { href: "/services/electrical-repairs", es: "electrical-repairs", label: "Marine Electrical", labelEs: "Eléctrico náutico" },
  { href: "/services/cooling-system-repairs", es: "cooling-system-repairs", label: "Cooling Systems", labelEs: "Enfriamiento" },
  { href: "/services/boat-maintenance", es: "boat-maintenance", label: "Routine Maintenance", labelEs: "Mantenimiento" },
  { href: "/services/plumbing-repairs", es: "plumbing-repairs", label: "Marine Plumbing", labelEs: "Plomería náutica" },
] as const;

export function Footer() {
  const pathname = usePathname() || "/";
  const locale = localeFromPath(pathname);

  return (
    <footer className="site-footer mt-auto">
      <div className="wrap teak-footer">
        <p className="brand-wordmark">Doctor Yachts</p>
        <address className="not-italic leading-relaxed">
          {site.streetAddress}, {site.addressLocality}, {site.addressRegion} {site.postalCode}
          <br />
          <a href={site.phoneHref}>{site.phone}</a>
          <br />
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <br />
          Mon–Fri 7 AM–6 PM
          <br />
          Closed Saturday and Sunday
        </address>
        <ul>
          {hubs.map((hub) => (
            <li key={hub.href}>
              <Link href={locale === "es" ? servicePath(hub.es, "es") : hub.href}>
                {locale === "es" ? hub.labelEs : hub.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap flex flex-wrap gap-x-4 gap-y-1 pb-6 text-sm">
        <Link href={pathFor(locale, "/about")}>{locale === "es" ? "Nosotros" : "About"}</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/reviews">Reviews</Link>
        <span>© {new Date().getFullYear()} Doctor Yachts</span>
      </div>
    </footer>
  );
}
