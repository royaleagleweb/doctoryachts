import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Suspense, type ReactNode } from "react";
import { DocumentLang } from "@/components/DocumentLang";
import { Footer } from "@/components/Footer";
import { GaPageViews, GoogleAnalytics } from "@/components/GoogleAnalytics";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileCta } from "@/components/MobileCta";
import { ScrollReveal } from "@/components/ScrollReveal";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";
import { ICON_CACHE } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n-server";
import { homeMetaDescription } from "@/lib/page-meta";
import { absoluteUrl, defaultOgImage, localBusinessJsonLd, webSiteJsonLd } from "@/lib/seo";
import { seoKeywords, site } from "@/lib/site";
import "./globals.css";
import "./teak.css";

/** Body and UI — Inter. */
const sans = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Headlines — Playfair Display. */
const display = Playfair_Display({
  variable: "--font-lux",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const iconV = `?v=${ICON_CACHE}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Mobile Boat Mechanic Fort Lauderdale | Doctor Yachts",
    template: `%s | Doctor Yachts`,
  },
  description: homeMetaDescription,
  keywords: [...seoKeywords],
  icons: {
    icon: [
      { url: `/favicon.ico${iconV}`, sizes: "48x48", type: "image/x-icon" },
      { url: `/icon.png${iconV}`, sizes: "32x32", type: "image/png" },
      { url: `/icon-512.png${iconV}`, sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: `/apple-icon.png${iconV}`, sizes: "180x180", type: "image/png" }],
    shortcut: `/favicon.ico${iconV}`,
  },
  alternates: {
    canonical: absoluteUrl("/"),
    languages: {
      en: absoluteUrl("/"),
      es: absoluteUrl("/es"),
      "x-default": absoluteUrl("/"),
    },
  },
  openGraph: {
    title: "Mobile Boat Mechanic Fort Lauderdale | Doctor Yachts",
    description: homeMetaDescription,
    url: site.url,
    siteName: site.name,
    type: "website",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mobile Boat Mechanic Fort Lauderdale | Doctor Yachts",
    description: homeMetaDescription,
    images: [defaultOgImage.url],
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const locale = await getRequestLocale();
  return (
    <html lang={locale} className={`${sans.variable} ${display.variable} h-full antialiased`}>
      <body className="relative flex min-h-full flex-col font-sans">
        <DocumentLang />
        <JsonLd data={[localBusinessJsonLd(locale), webSiteJsonLd()]} />
        <ScrollReveal />
        <Header />
        <main className="relative z-[2] flex-1">{children}</main>
        <Footer />
        <MobileCta />
        {GA_MEASUREMENT_ID ? (
          <>
            <GoogleAnalytics measurementId={GA_MEASUREMENT_ID} />
            <Suspense fallback={null}>
              <GaPageViews />
            </Suspense>
          </>
        ) : null}
      </body>
    </html>
  );
}
