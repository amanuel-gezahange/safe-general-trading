import type { ReactNode } from "react";

type TileArtProps = {
  /** Formula, abbreviation or icon shown large in the middle. */
  children: ReactNode;
  /** Small label in the top corner, e.g. a grade. */
  badge?: string;
  /** Fill a page-hero frame instead of a card image slot. */
  hero?: boolean;
};

/**
 * Brand-colour graphic used where there is no photo:
 * products and industries the client has not supplied images for.
 */
export default function TileArt({ children, badge, hero = false }: TileArtProps) {
  return (
    <span className={hero ? "sgt-tileart sgt-tileart--hero" : "sgt-tileart"} aria-hidden="true">
      {badge && <span className="sgt-tileart-badge">{badge}</span>}
      <span className="sgt-tileart-symbol">{children}</span>
    </span>
  );
}
