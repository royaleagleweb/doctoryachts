import type { Metadata } from "next";
import Link from "next/link";
import { GoogleRatingBadge, GoogleReviewsSection } from "@/components/GoogleReviews";
import { JsonLd } from "@/components/JsonLd";
import { servicePath } from "@/lib/i18n";
import { homeMetaDescriptionEs } from "@/lib/page-meta";
import { buildMetadata, googleReviewsJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { heroStill, heroStillSmall, serviceStills, type SunlitStill } from "@/lib/sunlit-media";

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

const hubs: { title: string; href: string; text: string; still: SunlitStill }[] = [
  {
    title: "Reparación de motores",
    href: servicePath("marine-engine-repair", "es"),
    text: "Motores internos, diagnosticados en el muelle antes de piezas.",
    still: serviceStills.engine,
  },
  {
    title: "Servicio de fuera de borda",
    href: servicePath("outboard-motor-repair", "es"),
    text: "Motores fuera de borda, donde el bote ya está.",
    still: serviceStills.outboard,
  },
  {
    title: "Eléctrico náutico",
    href: servicePath("electrical-repairs", "es"),
    text: "Arranque, carga y fallas eléctricas a bordo.",
    still: serviceStills.electrical,
  },
  {
    title: "Sistemas de enfriamiento",
    href: servicePath("cooling-system-repairs", "es"),
    text: "Agua cruda, impulsores y sobrecalentamiento en el slip.",
    still: serviceStills.cooling,
  },
  {
    title: "Mantenimiento y servicio 100/300 horas",
    href: servicePath("boat-maintenance", "es"),
    text: "Servicio de intervalo, incluso visitas de 100 y 300 horas.",
    still: serviceStills.maintenance,
  },
  {
    title: "Plomería náutica",
    href: servicePath("plumbing-repairs", "es"),
    text: "Bombas, fugas y agua dulce en el bote.",
    still: serviceStills.plumbing,
  },
];

const steps = [
  { n: "01", t: "Llame o escriba con el problema", d: "Cuéntenos qué hace el bote y dónde está amarrado." },
  { n: "02", t: "Vamos a su slip en Fort Lauderdale", d: "En el muelle cuando la marina o el muelle privado lo permiten." },
  { n: "03", t: "Diagnóstico, reparación y prueba en el muelle", d: "Primero los hallazgos. Después la reparación, verificada antes de irnos." },
];

function Still({ still, priority = false }: { still: SunlitStill; priority?: boolean }) {
  const small = still === heroStill ? heroStillSmall : null;
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={small ? `${small.avif} 900w, ${still.avif} 1600w` : still.avif}
        sizes={small ? "100vw" : "(min-width: 900px) 33vw, 100vw"}
      />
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

      <section className="sun-hero" aria-labelledby="home-hero-title">
        <div className="wrap sun-hero__copy">
          <h1 id="home-hero-title">Mecánica de yates en el muelle en Fort Lauderdale</h1>
          <p>
            Motores marinos, fuera de borda, eléctrico, enfriamiento, plomería y servicio de 100 y
            300 horas en el muelle. Fort Lauderdale, Miami y slips cercanos. Confirmamos por
            teléfono: {site.hoursEs}
          </p>
          <a className="btn" href={site.phoneHref}>
            Llamar {site.phone}
          </a>
          <GoogleRatingBadge locale="es" className="sun-rating" />
        </div>
      </section>

      <figure className="sun-hero__photo">
        <Still still={heroStill} priority />
      </figure>

      <section className="sun-block" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <h2 id="services-title">Servicios</h2>
          <ul className="sun-services">
            {hubs.map((hub) => (
              <li key={hub.href}>
                <Link href={hub.href} className="sun-service">
                  <div className="sun-service__photo">
                    <Still still={hub.still} />
                  </div>
                  <h3>{hub.title}</h3>
                  <p>{hub.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sun-steps" aria-labelledby="steps-title">
        <div className="wrap">
          <h2 id="steps-title">Cómo funciona</h2>
          <ol>
            {steps.map((step) => (
              <li key={step.n}>
                <span>{step.n}</span>
                <h3>{step.t}</h3>
                <p>{step.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <GoogleReviewsSection locale="es" />

      <section className="sun-close" aria-labelledby="close-title">
        <div className="wrap">
          <h2 id="close-title">El mecánico que va al barco.</h2>
          <p>{site.hoursEs}</p>
          <a className="btn" href={site.phoneHref}>
            Llamar {site.phone}
          </a>
        </div>
      </section>
    </>
  );
}
