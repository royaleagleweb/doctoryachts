import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { servicePath } from "@/lib/i18n";
import { googleReviews, googleReviewSummary } from "@/lib/google-reviews";
import { homeMetaDescriptionEs } from "@/lib/page-meta";
import { buildMetadata, googleReviewsJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { teakStills, type TeakStill } from "@/lib/teak-media";

export const metadata: Metadata = buildMetadata({
  title: "Mecánico de yates móvil Fort Lauderdale | Doctor Yachts",
  description: homeMetaDescriptionEs,
  path: "/es",
  locale: "es",
  keywords: [
    "mecánico de yates Fort Lauderdale",
    "reparación de barcos",
    "mantenimiento de yates",
    "mecánico náutico",
    "el sur de la Florida",
  ],
});

const hubs: { title: string; href: string; still: TeakStill }[] = [
  { title: "Reparación de motores", href: servicePath("marine-engine-repair", "es"), still: teakStills.engine },
  { title: "Fuera de borda", href: servicePath("outboard-motor-repair", "es"), still: teakStills.outboard },
  { title: "Eléctrico náutico", href: servicePath("electrical-repairs", "es"), still: teakStills.electrical },
  { title: "Enfriamiento", href: servicePath("cooling-system-repairs", "es"), still: teakStills.cooling },
  { title: "Mantenimiento", href: servicePath("boat-maintenance", "es"), still: teakStills.maintenance },
  { title: "Plomería náutica", href: servicePath("plumbing-repairs", "es"), still: teakStills.plumbing },
];

function Photo({ still, priority = false }: { still: TeakStill; priority?: boolean }) {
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

export default function SpanishHomePage() {
  return (
    <>
      <JsonLd data={googleReviewsJsonLd()} />
      <section className="teak-hero" aria-labelledby="home-hero-title">
        <div className="teak-hero__photo">
          <Photo still={teakStills.hero} priority />
        </div>
        <div className="teak-hero__copy">
          <h1 id="home-hero-title">Cuidado digno de su yate</h1>
          <p className="teak-hero__place">Fort Lauderdale, FL</p>
          <a className="btn" href={site.phoneHref}>
            Llamar {site.phone}
          </a>
        </div>
      </section>
      <p className="teak-trust">
        5.0 ★ · {googleReviewSummary.reviewCount} reseñas de Google | En el muelle en Fort Lauderdale · Lun–Vie 7–18
      </p>
      <section className="teak-section" id="services">
        <div className="wrap">
          <p className="teak-kicker">Servicios</p>
          <h2>Cuidado para cada sistema a bordo</h2>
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
      <section className="teak-dispatch">
        <div className="teak-dispatch__copy">
          <p className="teak-kicker" style={{ textAlign: "left" }}>
            Servicio en el muelle
          </p>
          <h2>Cómo funciona el servicio en el muelle</h2>
          <ol>
            <li>
              <span>01</span> Llame o escriba
            </li>
            <li>
              <span>02</span> Vamos a su slip
            </li>
            <li>
              <span>03</span> Probado y listo para el agua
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
      <section className="teak-reviews" id="reviews">
        <div className="teak-reviews__copy">
          <h2>Lo que dicen los dueños</h2>
          <p className="teak-reviews__score">5.0 ★ · {googleReviewSummary.reviewCount} reseñas de Google</p>
          <div className="teak-reviews__links">
            <a href={googleReviewSummary.readUrl} target="_blank" rel="noopener noreferrer">
              Leer en Google
            </a>
            <a href={googleReviewSummary.writeUrl} target="_blank" rel="noopener noreferrer">
              Dejar una reseña
            </a>
          </div>
          <ul className="teak-review-cards">
            {googleReviews.map((review) => (
              <li key={review.name}>
                <span className="review-stars" aria-label="5 de 5 estrellas">
                  ★★★★★
                </span>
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
      <section className="teak-cta">
        <div className="teak-cta__photo">
          <Photo still={teakStills.cta} />
        </div>
        <div className="teak-cta__card">
          <h2>Listos en su slip en Fort Lauderdale</h2>
          <a className="btn" href={site.phoneHref}>
            Llamar {site.phone}
          </a>
        </div>
      </section>
    </>
  );
}
