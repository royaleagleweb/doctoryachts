/**
 * Mediterranean Sun & Teak photography supplied for this redesign.
 * Files live in /public/images/teak as AVIF and WebP derivatives.
 * These are illustrative yacht and marine photographs, not photos of Doctor Yachts jobs.
 */

export type TeakStill = {
  avif: string;
  webp: string;
  width: number;
  height: number;
  alt: string;
};

function still(name: string, width: number, height: number, alt: string): TeakStill {
  return {
    avif: `/images/teak/${name}.avif`,
    webp: `/images/teak/${name}.webp`,
    width,
    height,
    alt,
  };
}

export const teakStills = {
  hero: still(
    "hero-superyacht",
    1280,
    720,
    "A white superyacht on clear turquoise water beside a rocky Mediterranean shore.",
  ),
  engine: still(
    "service-engine",
    1152,
    864,
    "A marine diesel engine with polished pipework in a yacht engine room.",
  ),
  outboard: still(
    "service-outboard",
    1152,
    864,
    "Twin black outboard motors on the stern of a boat.",
  ),
  electrical: still(
    "service-electrical",
    1152,
    864,
    "A yacht helm with navigation screens, gauges, and a wooden wheel.",
  ),
  cooling: still(
    "service-cooling",
    1152,
    864,
    "Marine cooling machinery with pumps, filters, and stainless fittings.",
  ),
  maintenance: still(
    "service-maintenance",
    1152,
    864,
    "A teak yacht deck looking out over blue water.",
  ),
  plumbing: still(
    "service-plumbing",
    1152,
    864,
    "Yacht plumbing with brass valves, gauges, and stainless pipework.",
  ),
  marina: still(
    "gallery-marina-wide",
    1280,
    720,
    "Motor yachts tied along a sunny marina lined with palm trees.",
  ),
  teak: still("gallery-teak-closeup", 1152, 864, "Close view of varnished teak deck planks."),
  stern: still("gallery-stern-slip", 1152, 864, "The stern of a white motor yacht in a slip."),
  bow: still("gallery-cruising-bow", 1152, 864, "The bow of a white yacht on blue water."),
  reviews: still(
    "reviews-yacht",
    864,
    1152,
    "Bow of a white motor yacht at anchor in turquoise water.",
  ),
  cta: still(
    "cta-golden-yacht",
    1280,
    720,
    "A white yacht on calm water in warm late-afternoon light.",
  ),
  wood: still("teak-texture", 1280, 720, "Oiled teak deck planks."),
} as const;

export const hubPhoto: Record<string, TeakStill> = {
  "engine-repair": teakStills.engine,
  outboard: teakStills.outboard,
  electrical: teakStills.electrical,
  cooling: teakStills.cooling,
  maintenance: teakStills.maintenance,
  "hour-100": teakStills.maintenance,
  "hour-300": teakStills.maintenance,
  systems: teakStills.plumbing,
};
