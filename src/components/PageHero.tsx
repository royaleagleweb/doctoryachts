import type { ReactNode } from "react";
import { CoastChart, CompassRose } from "@/components/Nautical";
import type { TeakStill } from "@/lib/teak-media";

type PageHeroProps = {
  eyebrow?: string;
  kicker?: ReactNode;
  title: string;
  subhead?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  meta?: ReactNode;
  size?: "default" | "display";
  showMap?: boolean;
  photo?: TeakStill;
};

/** Navy band hero. Photo treatment was removed; brass type sits on the ink ground. */
export function PageHero({
  eyebrow,
  kicker,
  title,
  subhead,
  description,
  actions,
  meta,
  size = "default",
  showMap = false,
  photo,
}: PageHeroProps) {
  const classes = [
    "page-hero",
    "page-hero--band",
    size === "display" ? "page-hero--display" : "",
    showMap ? "page-hero--map" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={classes}>
      {showMap ? null : (
        <div className="page-hero__compass">
          <CompassRose />
        </div>
      )}
      <div className="wrap page-hero__grid">
        <div className="page-hero__copy">
          {meta}
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          {kicker && <p className="page-hero__kicker">{kicker}</p>}
          <h1 className="font-display">{title}</h1>
          {subhead && <p className="page-hero__subhead">{subhead}</p>}
          {description && <div className="page-hero__desc">{description}</div>}
          {actions && <div className="page-hero__actions">{actions}</div>}
        </div>
        {showMap ? <CoastChart /> : null}
      </div>
      {photo ? (
        <div className="wrap page-hero__photo">
          <picture>
            <source type="image/avif" srcSet={photo.avif} />
            <img
              src={photo.webp}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              decoding="async"
            />
          </picture>
        </div>
      ) : null}
    </section>
  );
}
