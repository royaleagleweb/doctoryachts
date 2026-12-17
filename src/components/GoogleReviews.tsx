import { CountUp } from "@/components/CountUp";
import { Button } from "@/components/Button";
import { Section } from "@/components/Section";
import type { Locale } from "@/lib/i18n";
import { googleReviewSummary, googleReviews } from "@/lib/google-reviews";

function Stars({ count }: { count: number }) {
  return (
    <span className="review-stars" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} aria-hidden className={i < count ? "is-on" : "is-off"}>
          ★
        </span>
      ))}
    </span>
  );
}

export function GoogleRatingBadge({
  locale = "en",
  animate = false,
  className = "",
}: {
  locale?: Locale;
  animate?: boolean;
  className?: string;
}) {
  const label =
    locale === "es"
      ? `${googleReviewSummary.ratingLabel} · ${googleReviewSummary.reviewCount} reseñas de Google`
      : `${googleReviewSummary.ratingLabel} · ${googleReviewSummary.reviewCount} Google reviews`;

  return (
    <a
      className={["google-badge", className].filter(Boolean).join(" ")}
      href={googleReviewSummary.readUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Stars count={5} />
      {animate ? (
        <span>
          <CountUp value={googleReviewSummary.ratingValue} decimals={1} />
          <span aria-hidden> · </span>
          <CountUp value={googleReviewSummary.reviewCount} />
          {locale === "es" ? " reseñas de Google" : " Google reviews"}
        </span>
      ) : (
        <span>{label}</span>
      )}
    </a>
  );
}

export function GoogleReviewCards() {
  return (
    <ul className="review-grid">
      {googleReviews.map((review) => (
        <li key={review.name} className="card review-card">
          <p className="review-card__label">Google review</p>
          <p className="review-card__name">{review.name}</p>
          <Stars count={review.stars} />
          <p className="review-card__text">{review.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function GoogleReviewActions({ locale = "en" }: { locale?: Locale }) {
  const read = locale === "es" ? "Lea todas las reseñas en Google" : "Read all reviews on Google";
  const write = locale === "es" ? "Deje una reseña" : "Leave a review";
  return (
    <div className="google-review-actions">
      <Button href={googleReviewSummary.readUrl} target="_blank" rel="noopener noreferrer">
        {read}
      </Button>
      <Button
        href={googleReviewSummary.writeUrl}
        variant="ghost"
        target="_blank"
        rel="noopener noreferrer"
      >
        {write}
      </Button>
    </div>
  );
}

/** Homepage reviews block: real rating, verbatim quotes, read and write links. */
export function GoogleReviewsSection({ locale = "en" }: { locale?: Locale }) {
  const es = locale === "es";
  return (
    <Section id="reviews" tone="soft">
      <div className="google-reviews__head">
        <div>
          <p className="eyebrow">{es ? "Reseñas de Google" : "Google reviews"}</p>
          <h2 className="font-display">
            {es ? "Lo que escribieron los dueños" : "What owners wrote on Google"}
          </h2>
          <p className="google-reviews__score">
            <CountUp
              className="google-reviews__rating"
              value={googleReviewSummary.ratingValue}
              decimals={1}
            />
            <span>
              {es ? " de " : " from "}
              <CountUp value={googleReviewSummary.reviewCount} />
              {es ? " reseñas de Google" : " Google reviews"}
            </span>
          </p>
        </div>
        <GoogleReviewActions locale={locale} />
      </div>
      <GoogleReviewCards />
    </Section>
  );
}
