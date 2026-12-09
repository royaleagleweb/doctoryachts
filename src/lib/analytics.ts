/**
 * GA4 is off unless NEXT_PUBLIC_GA_MEASUREMENT_ID is a measurement ID.
 * Next.js inlines NEXT_PUBLIC_* at build time. Unset, these helpers
 * no-op and the layout renders no tag.
 *
 * PLACEHOLDER: no GA4 property exists for doctoryachts.com yet.
 * When the property and web stream are created, set the build variable
 * NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX (the real measurement ID)
 * in Cloudflare and rebuild. Nothing here hardcodes an ID.
 */

const MEASUREMENT_ID = /^G-[A-Z0-9]+$/;

export const GA_MEASUREMENT_ID = readGaMeasurementId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);

function readGaMeasurementId(raw: string | undefined): string | undefined {
  const value = raw?.trim() ?? "";
  return MEASUREMENT_ID.test(value) ? value : undefined;
}

type EventParams = Record<string, string>;

type GtagCommand = "js" | "config" | "event";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (command: GtagCommand, ...args: unknown[]) => void;
  }
}

function ensureGtag(): Window["gtag"] | undefined {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined") return undefined;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    // Queue until gtag.js loads. gtag.js indexes this like the official snippet.
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }
  return window.gtag;
}

/** No-op when the measurement ID is unset or before the browser exists. */
export function trackEvent(name: string, params?: EventParams) {
  const gtag = ensureGtag();
  if (!gtag) return;
  gtag("event", name, params);
}

export function trackPageView(pagePath: string) {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined") return;
  const path = pagePath.split("?")[0] || "/";
  const pageLanguage = path === "/es" || path.startsWith("/es/") ? "es" : "en";
  trackEvent("page_view", {
    page_path: pagePath || "/",
    page_location: window.location.href,
    page_title: document.title,
    page_language: pageLanguage,
  });
}

/** Lead forms on the site, and the API endpoint each one posts to. */
export type LeadForm = "book" | "contact" | "free-estimate";

/** generate_lead `form_type`: which endpoint accepted the lead. */
export type LeadFormType = "book" | "contact";

const FORM_TYPE_BY_FORM: Record<LeadForm, LeadFormType> = {
  book: "book",
  contact: "contact",
  "free-estimate": "contact", // free-estimate posts to /api/contact
};

/**
 * Successful lead form only. Call after the API (/api/book or /api/contact)
 * accepts the submission — never on submit click or on a failed send.
 * Sends generate_lead with form_type "book" or "contact", plus form_name
 * so free-estimate can be told apart from the plain contact form.
 */
export function trackLead(form: LeadForm, pageLanguage: "en" | "es") {
  trackEvent("generate_lead", {
    form_type: FORM_TYPE_BY_FORM[form],
    form_name: form,
    page_language: pageLanguage,
  });
}

/** The shop's click-to-call link. Only this number counts as a phone lead. */
export const SHOP_PHONE_HREF = "tel:+19547701910";

export function isShopPhoneHref(href: string): boolean {
  return href.trim().replace(/\s+/g, "").toLowerCase() === SHOP_PHONE_HREF;
}
