import { site } from "./site";

/**
 * Public Google Business Profile facts the owner confirmed.
 * Quotes below are copied verbatim from the Maps listing.
 * Do not edit, trim, translate, or invent names, star counts, or text.
 * Relative dates are omitted on purpose — they go stale.
 */
export const googleReviewSummary = {
  ratingValue: 5,
  ratingLabel: "5.0",
  reviewCount: 17,
  /** Maps listing: read reviews. */
  readUrl: site.hasMap,
  /** Official “leave a review” link. */
  writeUrl: "https://g.page/r/CTexj9FWc6SUEAE/review",
} as const;

export type GoogleReview = {
  name: string;
  stars: number;
  text: string;
};

export const googleReviews: readonly GoogleReview[] = [
  {
    name: "James Leavitt",
    stars: 5,
    text: "A great find for boat owners. They came to the house on time. Super efficient, knowledgable, friendly. They identified issues and fixed them and great for routine maintenance. Highly recommend",
  },
  {
    name: "Tim Sonbert",
    stars: 5,
    text: "I'm a professional Captain and thought it was important to let everyone know what a pleasant experience I had with Eddie and his team.I have nothing but great things to say about the service they performed. Excellent work and professional and exceptional work.",
  },
  {
    name: "Asaf Amir",
    stars: 5,
    text: "Excellent service and very professional work. The team was reliable, knowledgeable, and did a great job. Highly recommend them for any boat repair and maintenance needs!",
  },
  {
    name: "Ben Berg",
    stars: 5,
    text: "Very good company, they come to you. Mobile Yacht maintenance, Roy and Eddie were very pleasant work with. Fast and reliable, the price was very fair.",
  },
  {
    name: "Eddi Cons",
    stars: 5,
    text: "Great service, they fixed my boat quickly and did a great job. Definitely recommend them.",
  },
];
