import type { Metadata } from "next";
import Link from "next/link";
import { GoogleRatingBadge, GoogleReviewsSection } from "@/components/GoogleReviews";
import { JsonLd } from "@/components/JsonLd";
import { homeMetaDescription } from "@/lib/page-meta";
import { buildMetadata, googleReviewsJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { heroStill, heroStillSmall, serviceStills, type SunlitStill } from "@/lib/sunlit-media";

export const metadata: Metadata = buildMetadata({
  title: "Mobile Boat Mechanic Fort Lauderdale | Doctor Yachts",
  description: homeMetaDescription,
  path: "/",
});

const hubs: { title: string; href: string; text: string; still: SunlitStill }[] = [
  {
    title: "Engine Repair",
    href: "/services/marine-engine-repair",
    text: "Inboard marine engines, diagnosed at the dock before parts.",
    still: serviceStills.engine,
  },
  {
    title: "Outboard Service",
    href: "/services/outboard-motor-repair",
    text: "Outboard motors serviced and repaired where the boat sits.",
    still: serviceStills.outboard,
  },
  {
    title: "Marine Electrical",
    href: "/services/electrical-repairs",
    text: "Starting, charging, and onboard electrical faults.",
    still: serviceStills.electrical,
  },
  {
    title: "Cooling Systems",
    href: "/services/cooling-system-repairs",
    text: "Raw-water flow, impellers, and overheating traced at the slip.",
    still: serviceStills.cooling,
  },
  {
    title: "Maintenance & 100/300-Hour Service",
    href: "/services/boat-maintenance",
    text: "Interval service, including 100-hour and 300-hour dockside visits.",
    still: serviceStills.maintenance,
  },
  {
    title: "Marine Plumbing",
    href: "/services/plumbing-repairs",
    text: "Pumps, leaks, and freshwater plumbing on the boat.",
    still: serviceStills.plumbing,
  },
];

const steps = [
  { n: "01", t: "Call or text with the issue", d: "Tell us what the boat is doing, and where it is tied up." },
  { n: "02", t: "We come to your slip in Fort Lauderdale", d: "Dockside when the marina or private dock is accessible." },
  { n: "03", t: "Diagnosed, repaired, and verified at the dock", d: "Findings first. Then the repair, checked before we leave." },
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
      <source
        type="image/webp"
        srcSet={small ? `${small.webp} 900w, ${still.webp} 1600w` : still.webp}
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

export default function HomePage() {
  return (
    <>
      <JsonLd data={googleReviewsJsonLd()} />

      <section className="sun-hero" aria-labelledby="home-hero-title">
        <div className="wrap sun-hero__copy">
          <h1 id="home-hero-title">Dockside Yacht Care in Fort Lauderdale</h1>
          <p>
            Marine engines, outboards, electrical, cooling, plumbing, and 100- and 300-hour
            service at the dock. Fort Lauderdale, Miami, and nearby South Florida slips. We
            confirm by phone {site.hours}
          </p>
          <a className="btn" href={site.phoneHref}>
            Call {site.phone}
          </a>
          <GoogleRatingBadge className="sun-rating" />
        </div>
      </section>

      <figure className="sun-hero__photo">
        <Still still={heroStill} priority />
      </figure>

      <section className="sun-block" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <h2 id="services-title">Yacht services</h2>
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
          <h2 id="steps-title">How it works</h2>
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

      <GoogleReviewsSection />

      <section className="sun-close" aria-labelledby="close-title">
        <div className="wrap">
          <h2 id="close-title">The mechanic who comes to the boat.</h2>
          <p>Monday–Friday, 7:00 AM – 6:00 PM. Closed Saturday and Sunday.</p>
          <a className="btn" href={site.phoneHref}>
            Call {site.phone}
          </a>
        </div>
      </section>
    </>
  );
}
