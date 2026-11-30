import { site } from "@/lib/site";

/** Public profiles already verified for this shop. No extra networks. */
export function ProfileLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={["profile-links", className].filter(Boolean).join(" ")}>
      <li>
        <a href={site.hasMap} target="_blank" rel="noopener noreferrer">
          Find us on Google Maps
        </a>
      </li>
      <li>
        <a href={site.social.instagram} target="_blank" rel="noopener noreferrer">
          Instagram @doctoryachts
        </a>
      </li>
      <li>
        <a href={site.profiles.yelp} target="_blank" rel="noopener noreferrer">
          Yelp
        </a>
      </li>
    </ul>
  );
}
