import Link from "next/link";
import type { ReactNode } from "react";
import { ChartPlate } from "@/components/Nautical";

type MediaCardProps = {
  href?: string;
  mark?: string;
  seed?: number;
  title?: ReactNode;
  kicker?: string;
  description?: ReactNode;
  footer?: ReactNode;
};

/** Chart tile for service and location indexes. No photograph. */
export function MediaCard({
  href,
  mark,
  seed,
  title,
  kicker,
  description,
  footer,
}: MediaCardProps) {
  const plateSeed = seed ?? (typeof title === "string" ? title.length : kicker?.length ?? 1);
  const body = (
    <article className="media-card group flex h-full flex-col">
      <div className="media-card__shot relative aspect-[16/10] overflow-hidden">
        <ChartPlate seed={plateSeed} icon={mark} />
      </div>
      {(kicker || title || description || footer) && (
        <div className="flex flex-1 flex-col">
          {kicker && <p className="text-sm font-medium text-gold">{kicker}</p>}
          {title && (
            <h3 className="font-display text-lg font-bold tracking-tight">{title}</h3>
          )}
          {description && (
            <div className="mt-2 flex-1 text-sm leading-relaxed text-steel">{description}</div>
          )}
          {footer}
        </div>
      )}
    </article>
  );

  if (href) {
    return (
      <Link href={href} className="media-card-link no-underline">
        {body}
      </Link>
    );
  }
  return body;
}
