import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { GoogleRatingBadge, GoogleReviewActions, GoogleReviewCards } from "@/components/GoogleReviews";
import { googleReviewSummary } from "@/lib/google-reviews";
import { breadcrumbJsonLd, buildMetadata, googleReviewsJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Boat Mechanic Reviews | Fort Lauderdale Clients",
  description:
    "Leave a Doctor Yachts review on Google or Yelp Fort Lauderdale. Diagnose-first boat mechanic. Free estimates. Call " +
    site.phone +
    ".",
  path: "/reviews",
  keywords: [
    "boat mechanic reviews Fort Lauderdale",
    "Doctor Yachts reviews",
    "boat repair reviews South Florida",
  ],
});

/** Standards we aim for — not presented as live Google reviews */
const standards = [
  {
    title: "Honest diagnosis",
    body: "Clear findings before parts pressure—so you know what is urgent versus what can wait.",
  },
  {
    title: "Dockside when it helps",
    body: "Mobile and marina visits when access allows, so many jobs don’t start with a tow.",
  },
  {
    title: "Plain-language options",
    body: "Free estimates on recommended work and notes you can keep for surveys or the next trip.",
  },
];

export default function ReviewsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Reviews", path: "/reviews" },
          ]),
          googleReviewsJsonLd(),
        ]}
      />

      <PageHero
        eyebrow="Reviews"
        title="Reviews & reputation"
        subhead="What we stand for on every visit."
        description="5.0 from 17 Google reviews for Doctor Yachts. Read them below, or leave a review on Google or Yelp."
        actions={
          <>
            <GoogleReviewActions />
            <Button href={site.profiles.yelp} variant="ghost" target="_blank" rel="noopener noreferrer">
              Yelp
            </Button>
          </>
        }
      />

      <Section id="reviews">
        <GoogleRatingBadge />
        <GoogleReviewCards />
      </Section>

      <Section>
        <div className="space-y-10">
          <div className="grid gap-5 md:grid-cols-3">
            {standards.map((s) => (
              <Card key={s.title} as="article" className="flex h-full flex-col p-6">
                <h2 className="font-display text-navy">{s.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-steel">{s.body}</p>
              </Card>
            ))}
          </div>

          <div className="max-w-3xl">
            <h2 className="font-display text-navy">
              What boat owners in Fort Lauderdale usually care about
            </h2>
            <p className="mt-3 text-steel">
              A good boat mechanic review usually comes down to three things: honesty about what can
              wait, speed when something is safety-critical, and a diagnosis that sticks. Doctor
              Yachts is built around that standard—engines, electrical, cooling, and dockside service
              across South Florida.
            </p>
            <p className="mt-3 text-steel">
              Worked with us already? Leave a review on{" "}
              <a href={googleReviewSummary.writeUrl} rel="noopener noreferrer" target="_blank">
                Google
              </a>{" "}
              or{" "}
              <a href={site.profiles.yelp} rel="noopener noreferrer" target="_blank">
                Yelp
              </a>
              . Questions: call <a href={site.phoneHref}>{site.phone}</a> or email{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
            <div className="mt-4">
              <GoogleReviewActions />
            </div>
            <p className="mt-3 text-steel">
              Exploring service? See <Link href="/services">boat repair services</Link>,{" "}
              <Link href="/locations/fort-lauderdale">Fort Lauderdale coverage</Link>, or our{" "}
              <Link href="/faq">FAQ</Link>.
            </p>
          </div>

          <p className="text-sm text-steel">
            Ready to book? <Link href="/free-estimate">Request a free estimate</Link> or{" "}
            <Link href="/book">book online</Link>.
          </p>
        </div>
      </Section>

      <CTA />
    </>
  );
}
