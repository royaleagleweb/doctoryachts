import type { Metadata } from "next";
import { hreflangLanguages, localeFromPath, servicePath, type Locale } from "./i18n";
import { locations } from "./locations";
import { getLocalizedServices } from "./services-localized";
import { services } from "./services";
import { fitMetaDescription, fitPageTitle } from "./page-meta";
import {
  defaultSharePhoto,
  SHARE_HEIGHT,
  SHARE_WIDTH,
  shareImageForPath,
} from "./share-image";
import { googleReviewSummary, googleReviews } from "./google-reviews";
import { site, seoKeywords } from "./site";

type BuildMetaInput = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  noIndex?: boolean;
  locale?: Locale;
};

/** Default social/share image — keep in sync with LocalBusiness schema + layout OG. */
export const defaultOgImage = {
  url: defaultSharePhoto.src,
  width: SHARE_WIDTH,
  height: SHARE_HEIGHT,
  alt: defaultSharePhoto.alt,
  type: "image/jpeg",
} as const;

export function absoluteUrl(path = "/") {
  const base = site.url.replace(/\/$/, "");
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  noIndex = false,
  locale,
}: BuildMetaInput): Metadata {
  const url = absoluteUrl(path);
  const loc = locale ?? localeFromPath(path);
  const allKeywords = [...new Set([...keywords, ...seoKeywords.slice(0, 10)])];
  const languages = hreflangLanguages(path, site.url);
  // Indexable pages inherit the snippet limits. noindex combo pages keep
  // their templated titles so this helper does not rewrite them.
  const pageTitle = noIndex ? title : fitPageTitle(title);
  const pageDescription = noIndex ? description : fitMetaDescription(description);
  const share = shareImageForPath(path, loc);
  const image = {
    url: absoluteUrl(share.src),
    width: SHARE_WIDTH,
    height: SHARE_HEIGHT,
    alt: share.alt,
    type: "image/jpeg" as const,
  };

  return {
    title: { absolute: pageTitle },
    description: pageDescription,
    keywords: allKeywords,
    alternates: {
      canonical: url,
      languages,
    },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url,
      siteName: site.name,
      type: "website",
      locale: loc === "es" ? "es_US" : "en_US",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [image],
    },
  };
}

export function localBusinessJsonLd(locale: Locale = "en") {
  const localized = getLocalizedServices(locale);
  const catalogName =
    locale === "es"
      ? "Servicios de mecánico náutico en el sur de la Florida"
      : "South Florida marine mechanic services";
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    alternateName:
      locale === "es" ? "Doctor Yachts — mecánicos náuticos" : "Doctor Yachts Marine Mechanics",
    description: locale === "es" ? site.descriptionEs : site.description,
    url: locale === "es" ? `${site.url}/es` : site.url,
    telephone: site.phoneSchema,
    email: site.email,
    priceRange: "$$",
    slogan: locale === "es" ? site.taglineEs : site.tagline,
    image: absoluteUrl(defaultOgImage.url),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.streetAddress,
      addressLocality: site.addressLocality,
      addressRegion: site.addressRegion,
      postalCode: site.postalCode,
      addressCountry: site.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.latitude,
      longitude: site.longitude,
    },
    hasMap: site.hasMap,
    sameAs: [site.profiles.yelp, site.profiles.google, site.social.instagram, site.hasMap],
    areaServed: locations.map((loc) => ({
      "@type": "City",
      name: loc.name,
      containedInPlace: {
        "@type": "State",
        name: "Florida",
      },
    })),
    openingHours: [...site.hoursSchema],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "18:00",
      },
    ],
    knowsAbout:
      locale === "es"
        ? [
            "Mecánico de yates Fort Lauderdale",
            "Reparación de barcos Miami",
            "Mantenimiento de yates",
            "Mecánico náutico",
            "Servicio de motor fuera de borda",
            "Diagnóstico de yates",
            "Reparación eléctrica de barcos",
            "Sistema de enfriamiento",
            "Servicio 100 horas",
            "Servicio 300 horas",
            "Fort Lauderdale",
            "el sur de la Florida",
          ]
        : [
            "Yacht repair Fort Lauderdale",
            "Boat repair Miami",
            "Yacht mechanic Palm Beach",
            "Marine engine repair",
            "Marine electrical systems",
            "Dockside boat repair South Florida",
            "100-hour boat service",
            "300-hour boat service",
          ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: catalogName,
      itemListElement: localized.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: service.title,
          url: absoluteUrl(servicePath(services.find((s) => s.id === service.id)?.slug ?? service.slug, locale)),
        },
      })),
    },
  };
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: {
      "@type": "LocalBusiness",
      name: site.name,
      url: site.url,
      telephone: site.phoneSchema,
      email: site.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.streetAddress,
        addressLocality: site.addressLocality,
        addressRegion: site.addressRegion,
        postalCode: site.postalCode,
        addressCountry: site.addressCountry,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: site.latitude,
        longitude: site.longitude,
      },
      hasMap: site.hasMap,
      sameAs: [site.profiles.yelp, site.profiles.google, site.social.instagram, site.hasMap],
    },
    areaServed: locations.map((loc) => loc.name),
    serviceType: input.name,
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  dateModified: string;
  datePublished?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    dateModified: input.dateModified,
    datePublished: input.datePublished ?? input.dateModified,
    author: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    mainEntityOfPage: absoluteUrl(input.path),
    about: [
      "Boat repair",
      "Marine engine repair",
      "Fort Lauderdale",
      "South Florida",
    ],
  };
}

export function howToJsonLd(input: {
  name: string;
  description: string;
  steps: { name: string; text: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: input.name,
    description: input.description,
    step: input.steps.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: step.name,
      text: step.text,
    })),
  };
}

/** Rating and the reviews that are actually printed on the page. */
export function googleReviewsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    url: site.url,
    telephone: site.phoneSchema,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: googleReviewSummary.ratingLabel,
      reviewCount: String(googleReviewSummary.reviewCount),
      bestRating: "5",
      worstRating: "1",
    },
    review: googleReviews.map((review) => ({
      "@type": "Review",
      author: { "@type": "Person", name: review.name },
      reviewRating: {
        "@type": "Rating",
        ratingValue: String(review.stars),
        bestRating: "5",
        worstRating: "1",
      },
      reviewBody: review.text,
      itemReviewed: { "@id": `${site.url}/#business` },
    })),
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
  };
}
