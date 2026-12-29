import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { homeMetaDescription } from "@/lib/page-meta";
import { googleReviews, googleReviewSummary } from "@/lib/google-reviews";
import { buildMetadata, googleReviewsJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { teakStills, type TeakStill } from "@/lib/teak-media";

export const metadata: Metadata = buildMetadata({
  title: "Mobile Boat Mechanic Fort Lauderdale | Doctor Yachts",
  description: homeMetaDescription,
  path: "/",
});

const hubs: { title: string; href: string; still: TeakStill }[] = [
  { title: "Engine Repair", href: "/services/marine-engine-repair", still: teakStills.engine },
  { title: "Outboard Service", href: "/services/outboard-motor-repair", still: teakStills.outboard },
  { title: "Marine Electrical", href: "/services/electrical-repairs", still: teakStills.electrical },
  { title: "Cooling Systems", href: "/services/cooling-system-repairs", still: teakStills.cooling },
  { title: "Routine Maintenance", href: "/services/boat-maintenance", still: teakStills.maintenance },
  { title: "Marine Plumbing", href: "/services/plumbing-repairs", still: teakStills.plumbing },
];

function Photo({
  still,
  priority = false,
}: {
  still: TeakStill;
  priority?: boolean;
}) {
  return (
    <picture>
      <source type="image/avif" srcSet={still.avif} />
      <img
        src={still.webp}
        alt={still.alt}
        width={still.width}
        height={still.height}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? "eager" : "lazy"}
      />
    </picture>
  );
}

function Stars() {
  return (
    <span className="review-stars" role="img" aria-label="5 out of 5 stars">
      ★★★★★
    </span>
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={googleReviewsJsonLd()} />

      <section className="teak-hero" aria-labelledby="home-hero-title">
        <div className="teak-hero__photo">
          <Photo still={teakStills.hero} priority />
        </div>
        <div className="teak-hero__copy">
          <h1 id="home-hero-title">Care worthy of your yacht</h1>
          <p className="teak-hero__place">Fort Lauderdale, FL</p>
          <a className="btn" href={site.phoneHref}>
            Call {site.phone}
          </a>
          <p className="teak-hero__badge">
            5.0 <Stars /> · {googleReviewSummary.reviewCount} Google Reviews
          </p>
        </div>
      </section>

      <p className="teak-trust">
        5.0 <Stars /> · {googleReviewSummary.reviewCount} Google Reviews
        <span aria-hidden> | </span>
        Dockside in Fort Lauderdale · Mon–Fri 7 AM–6 PM
      </p>

      <section className="teak-section" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <p className="teak-kicker">Services</p>
          <h2 id="services-title">Care for every system aboard</h2>
          <ul className="teak-services">
            {hubs.map((hub) => (
              <li key={hub.href}>
                <Link href={hub.href} className="teak-tile">
                  <Photo still={hub.still} />
                  <span>{hub.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="teak-dispatch" id="dockside" aria-labelledby="dispatch-title">
        <div className="teak-dispatch__copy">
          <p className="teak-kicker" style={{ textAlign: "left" }}>
            Dockside service
          </p>
          <h2 id="dispatch-title">How dockside service works</h2>
          <ol>
            <li>
              <span>01</span> Call or Text
            </li>
            <li>
              <span>02</span> We Come to Your Slip
            </li>
            <li>
              <span>03</span> Tested &amp; Water-Ready
            </li>
          </ol>
        </div>
        <div className="teak-gallery">
          <figure>
            <Photo still={teakStills.marina} />
          </figure>
          <figure>
            <Photo still={teakStills.teak} />
          </figure>
          <figure>
            <Photo still={teakStills.stern} />
          </figure>
          <figure>
            <Photo still={teakStills.bow} />
          </figure>
        </div>
        <figure className="teak-marina">
          <Photo still={teakStills.marina} />
        </figure>
      </section>

      <section className="teak-reviews" id="reviews" aria-labelledby="reviews-title">
        <div className="teak-reviews__copy">
          <h2 id="reviews-title">What yacht owners say</h2>
          <p className="teak-reviews__score">
            5.0 <Stars /> · {googleReviewSummary.reviewCount} Google Reviews
          </p>
          <div className="teak-reviews__links">
            <a href={googleReviewSummary.readUrl} target="_blank" rel="noopener noreferrer">
              Read on Google
            </a>
            <a href={googleReviewSummary.writeUrl} target="_blank" rel="noopener noreferrer">
              Leave a Review
            </a>
          </div>
          <ul className="teak-review-cards">
            {googleReviews.map((review) => (
              <li key={review.name}>
                <Stars />
                <strong>{review.name}</strong>
                <p>{review.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="teak-reviews__photo">
          <Photo still={teakStills.reviews} />
        </div>
      </section>

      <section className="teak-cta" aria-labelledby="cta-title">
        <div className="teak-cta__photo">
          <Photo still={teakStills.cta} />
        </div>
        <div className="teak-cta__card">
          <h2 id="cta-title">Ready at your slip in Fort Lauderdale</h2>
          <a className="btn" href={site.phoneHref}>
            Call {site.phone}
          </a>
        </div>
      </section>
    </>
  );
}
