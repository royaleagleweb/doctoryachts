"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import {
  GA_MEASUREMENT_ID,
  isShopPhoneHref,
  trackEvent,
  trackPageView,
} from "@/lib/analytics";
import { localeFromPath } from "@/lib/i18n";

/**
 * GA4 via next/script (afterInteractive): the tag loads after hydration
 * so it does not block first paint. Route changes send page_view because
 * the App Router updates the URL with history.pushState and the default
 * gtag pageview would only see the first document.
 *
 * send_page_view is false so the config hit is not counted twice.
 * In the GA4 stream, turn off Enhanced measurement →
 * "Page changes based on browser history events", or client navigations
 * are counted again by gtag.js itself.
 */
export function GoogleAnalytics({ measurementId }: { measurementId: string }) {
  if (!GA_MEASUREMENT_ID || measurementId !== GA_MEASUREMENT_ID) return null;

  const config = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${measurementId}', { send_page_view: false });
`.trim();

  return (
    <>
      <Script id="ga4-config" strategy="afterInteractive">
        {config}
      </Script>
      <Script
        id="ga4-loader"
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <GaContactClicks />
    </>
  );
}

/** Wrapped in <Suspense> by the root layout — useSearchParams requires it. */
export function GaPageViews() {
  const pathname = usePathname() || "/";
  const searchParams = useSearchParams();
  const query = searchParams.toString();

  useEffect(() => {
    trackPageView(query ? `${pathname}?${query}` : pathname);
  }, [pathname, query]);

  return null;
}

/**
 * One delegated listener for the whole site (English and Spanish).
 * phone_call_click fires only for links to tel:+19547701910.
 */
function GaContactClicks() {
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (isShopPhoneHref(href)) {
        trackEvent("phone_call_click", {
          link_url: href.trim(),
          page_path: window.location.pathname,
          page_language: localeFromPath(window.location.pathname),
        });
      }
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
