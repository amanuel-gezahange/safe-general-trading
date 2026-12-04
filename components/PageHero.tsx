import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export type Crumb = { label: string; href?: string };

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav className="sgt-breadcrumb sgt-wrap" aria-label="Breadcrumb">
      <JsonLd data={breadcrumbJsonLd(items)} />
      <ol>
        {items.map((item, index) => (
          <li key={item.label}>
            {index > 0 && <ChevronRight size={13} aria-hidden="true" />}
            {item.href ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

type PageHeroProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  eyebrow?: string;
  image?: string;
  /** Alt text for the photo; leave unset when it is purely decorative. */
  imageAlt?: string;
  imagePriority?: boolean;
  /**
   * Make the subtitle the page's <h1> and the title a plain paragraph.
   * Looks identical; used on the homepage so the search phrase, not the slogan, is the heading.
   */
  subtitleIsHeading?: boolean;
  /** Custom visual (e.g. a graphic) shown in the curved frame instead of a photo. */
  media?: ReactNode;
  /** Body copy and/or action buttons. */
  children?: ReactNode;
};

/** Page heading: large brand-colour title and copy on the left, curved image on the right. */
export default function PageHero({
  title,
  subtitle,
  eyebrow,
  image,
  imageAlt = "",
  imagePriority = true,
  subtitleIsHeading = false,
  media,
  children,
}: PageHeroProps) {
  const hasVisual = Boolean(image || media);
  const TitleTag = subtitleIsHeading ? "p" : "h1";
  const SubtitleTag = subtitleIsHeading ? "h1" : "p";

  return (
    <section
      className={hasVisual ? "sgt-pagehero" : "sgt-pagehero sgt-pagehero--noimage"}
    >
      <div className="sgt-pagehero-text">
        {eyebrow && <span className="sgt-eyebrow">{eyebrow}</span>}
        <TitleTag className="sgt-pagehero-title">{title}</TitleTag>
        {subtitle && (
          <SubtitleTag className="sgt-pagehero-subtitle">{subtitle}</SubtitleTag>
        )}
        {children}
      </div>

      {media && <div className="sgt-pagehero-image sgt-pagehero-media">{media}</div>}

      {!media && image && (
        <div className="sgt-pagehero-image">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority={imagePriority}
            sizes="(max-width: 900px) 90vw, 58vw"
            style={{ objectFit: "cover" }}
          />
        </div>
      )}
    </section>
  );
}
