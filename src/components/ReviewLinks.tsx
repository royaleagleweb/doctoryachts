import { googleReviewSummary } from "@/lib/google-reviews";
import { site } from "@/lib/site";

type ReviewLinksProps = {
  className?: string;
};

/** Profile links. Google opens the Maps listing (read reviews), not the write form. */
export function ReviewLinks({ className = "" }: ReviewLinksProps) {
  return (
    <span className={["review-links", className].filter(Boolean).join(" ")}>
      <a href={googleReviewSummary.readUrl} target="_blank" rel="noopener noreferrer">
        Google
      </a>
      <span aria-hidden="true">·</span>
      <a href={site.profiles.yelp} target="_blank" rel="noopener noreferrer">
        Yelp
      </a>
    </span>
  );
}
