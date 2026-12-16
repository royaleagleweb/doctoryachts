import { cityListText, primaryMarket } from "./locations";

export const site = {
  name: "Doctor Yachts",
  tagline: "The mechanic who comes to the boat.",
  taglineEs: "El mecánico que va al barco.",
  /** Primary domain for sitemap, canonicals, and structured data. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://doctoryachts.com",
  description:
    "Boat repair & boat maintenance in Fort Lauderdale and South Florida. Mobile/dockside marine engine repair, electrical, and maintenance. Free estimates — Doctor Yachts.",
  descriptionEs:
    "Reparación de barcos y mantenimiento de yates en Fort Lauderdale y el sur de la Florida. Mecánico náutico móvil/en el muelle: motor, eléctrico y servicio. Presupuestos gratis — Doctor Yachts.",
  email: "info@doctoryachts.com",
  /** Visible phone text. JSON-LD uses `phoneSchema`; click-to-call uses `phoneHref`. */
  phone: "(954) 770-1910",
  phoneHref: "tel:+19547701910",
  /** International format for schema.org telephone only. */
  phoneSchema: "+1-954-770-1910",
  address: "Serving marinas & private docks across South Florida",
  addressEs: "Marinas y muelles privados en el sur de la Florida",
  streetAddress: "2029 SW 20th St",
  addressLocality: "Fort Lauderdale",
  addressRegion: "FL",
  postalCode: "33315",
  addressCountry: "US",
  /**
   * Shop pin for LocalBusiness.geo. OpenStreetMap Nominatim, 2026-10-24,
   * query "2029 SW 20th St, Fort Lauderdale, FL 33315" matched house 2029,
   * postcode 33315 (OSM way 10794984) at 26.0961825, -80.1651470.
   * Rounded to 5 decimal places.
   */
  latitude: 26.09618,
  longitude: -80.16515,
  /**
   * LocalBusiness.hasMap. Google Maps share link for the Fort Lauderdale shop.
   * The Business Profile share link stays in profiles.google (sameAs).
   */
  hasMap: "https://maps.app.goo.gl/ju2JpRX8RPKPBKZF6",
  serviceArea: `${primaryMarket} — ${cityListText}`,
  region: primaryMarket,
  hours: "Monday–Friday, 7:00 AM – 6:00 PM. Closed Saturday and Sunday.",
  hoursEs: "Lunes a viernes, 7:00 a. m. – 6:00 p. m. Cerrado sábado y domingo.",
  hoursSchema: ["Mo-Fr 07:00-18:00"],
  freeEstimates: true,
  /** Set real profile URLs when ready; empty = hidden in UI */
  social: {
    instagram: "https://www.instagram.com/doctoryachts/",
    facebook: "",
  },
  /** Public profiles used for sameAs + reviews links (do not invent extras) */
  profiles: {
    yelp: "https://www.yelp.com/biz/doctor-yachts-fort-lauderdale",
    google: "https://share.google/5bc4JtNqYSnIQCtRW",
  },
} as const;

/** Primary + secondary keywords (aligned to Drew's Marine keyword bank + yacht mechanic). */
export const seoKeywords = [
  "boat repair Fort Lauderdale",
  "boat repair South Florida",
  "boat maintenance Fort Lauderdale",
  "boat mechanic Fort Lauderdale",
  "mobile boat repair Fort Lauderdale",
  "dockside boat repair",
  "marine engine repair",
  "inboard engine repair",
  "outboard engine repair",
  "boat electrical repairs",
  "marine electronics installation",
  "yacht mechanic South Florida",
  "yacht repair Fort Lauderdale",
  "boat repair Miami",
  "boat mechanic Miami",
  "outboard engine maintenance",
  "cooling system repairs boat",
  "Doctor Yachts",
] as const;

export const navLinks = [
  { href: "/", label: "Home", labelEs: "Inicio", esHref: "/es" },
  { href: "/services", label: "Services", labelEs: "Servicios", esHref: "/es/servicios" },
  { href: "/locations", label: "Areas", labelEs: "Zonas", esHref: "/es/ubicaciones" },
  { href: "/guides", label: "Guides", labelEs: "Guías", esHref: "/guides" },
  { href: "/faq", label: "FAQ", labelEs: "Preguntas", esHref: "/es/preguntas" },
  { href: "/about", label: "About", labelEs: "Nosotros", esHref: "/es/nosotros" },
  { href: "/contact", label: "Contact", labelEs: "Contacto", esHref: "/es/contacto" },
  { href: "/book", label: "Book", labelEs: "Reservar", esHref: "/es/reservar" },
] as const;

/** Sitewide FAQ corpus for AEO (visible on /faq + schema). Keep answers ~40–80 words. */
export const homeFaqs = [
  {
    question: "Where does Doctor Yachts provide boat mechanic service?",
    answer:
      "We serve South Florida—including Fort Lauderdale, Miami / Miami Beach, and Palm Beach County—with mobile and dockside service when access allows.",
  },
  {
    question: "What does a boat mechanic do?",
    answer:
      "A boat mechanic diagnoses and repairs marine engines, electrical systems, cooling, pumps, and related systems. Doctor Yachts uses a diagnose-first process so you understand the fault before parts are replaced.",
  },
  {
    question: "Do you offer mobile boat repair in Fort Lauderdale and South Florida?",
    answer:
      "Yes. Mobile and dockside boat repair is a core service for no-starts, electrical issues, cooling problems, and many maintenance jobs when the marina or private dock is accessible.",
  },
  {
    question: "Do you give free estimates?",
    answer:
      "Yes. After we understand the symptoms and location, we provide free estimates for recommended repair work so you can decide before authorizing parts and labor.",
  },
  {
    question: "Do you repair both boats and yachts?",
    answer:
      "Yes. We service recreational boats and yachts—center consoles, cabin cruisers, sport yachts, motor yachts, and more—matched to vessel systems and access.",
  },
  {
    question: "How do I book boat repair?",
    answer:
      "Book online (service, vessel, schedule, contact) or call the shop. Include marina, slip, and symptoms so we can confirm the visit and bring the right tools.",
  },
  {
    question: "What should I do if my boat won’t start?",
    answer:
      "Check battery connections, kill switch, and fuel basics first. If it still won’t start, stop guessing parts and book mobile diagnostics—especially for weak cranking or intermittent electrical faults.",
  },
  {
    question: "Why is my boat engine overheating?",
    answer:
      "Most overheating is restricted raw-water flow: impeller, strainer, intake, thermostat, or heat exchanger issues. Reduce load and shut down if temperatures keep rising, then schedule cooling system repair.",
  },
] as const;
