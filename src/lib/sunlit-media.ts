/**
 * Sunlit marine stills for the coastal homepage.
 * Derivatives in /public/images are resized AVIF and WebP.
 *
 * Pexels License — https://www.pexels.com/license/ — free for commercial use.
 * - hero: Diego F. Parra, Pexels photo 843633. White motor yacht on turquoise water.
 * - svc-engine: Pixabay, Pexels photo 163236. White motor yacht underway.
 * - svc-outboard: Hami Durgut, Pexels photo 32967413. Johnson outboard.
 * - svc-electrical: Ron Lach, Pexels photo 9952353. Sunlit helm and deck.
 * - svc-cooling: Oriana Polito, Pexels photo 9408818. Yacht on turquoise water.
 * - svc-maintenance: ROMAN ODINTSOV, Pexels photo 8356413. Teak deck hardware.
 * - svc-plumbing: Noble Mathew, Pexels photo 14571106. Yacht at a Fort Lauderdale marina.
 */

export type SunlitStill = {
  avif: string;
  webp: string;
  width: number;
  height: number;
  alt: string;
};

export const heroStill: SunlitStill = {
  avif: "/images/hero-1600.avif",
  webp: "/images/hero-1600.webp",
  width: 1600,
  height: 900,
  alt: "A light-colored motor yacht cruising on turquoise water beside a palm-lined shore.",
};

export const heroStillSmall = {
  avif: "/images/hero-800.avif",
  webp: "/images/hero-800.webp",
  width: 900,
  height: 640,
} as const;

export const serviceStills = {
  engine: {
    avif: "/images/svc-engine.avif",
    webp: "/images/svc-engine.webp",
    width: 1000,
    height: 700,
    alt: "A white motor yacht moving across sunlit blue water.",
  },
  outboard: {
    avif: "/images/svc-outboard.avif",
    webp: "/images/svc-outboard.webp",
    width: 1000,
    height: 700,
    alt: "A white outboard motor on the stern of a boat.",
  },
  electrical: {
    avif: "/images/svc-electrical.avif",
    webp: "/images/svc-electrical.webp",
    width: 1000,
    height: 700,
    alt: "A boat helm and deck in bright daylight.",
  },
  cooling: {
    avif: "/images/svc-cooling.avif",
    webp: "/images/svc-cooling.webp",
    width: 1000,
    height: 700,
    alt: "A white yacht on clear turquoise water.",
  },
  maintenance: {
    avif: "/images/svc-maintenance.avif",
    webp: "/images/svc-maintenance.webp",
    width: 1000,
    height: 700,
    alt: "Teak deck with stainless cleats and line.",
  },
  plumbing: {
    avif: "/images/svc-plumbing.avif",
    webp: "/images/svc-plumbing.webp",
    width: 1000,
    height: 700,
    alt: "A white motor yacht alongside a palm-lined dock.",
  },
} as const satisfies Record<string, SunlitStill>;
