import type { LucideIcon } from "lucide-react";
import {
  CircleDot,
  Cog,
  Droplets,
  PaintRoller,
  Pill,
  Shirt,
  Sparkles,
  SprayCan,
  Waves,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  detergents: SprayCan,
  "personal-care": Sparkles,
  pharmaceuticals: Pill,
  soaps: Droplets,
  industrial: Cog,
  rubber: CircleDot,
  "textiles-leather": Shirt,
  "construction-coatings": PaintRoller,
  "water-treatment": Waves,
};

/** Icon for a business field, by slug. */
export default function FieldIcon({ slug, size = 30 }: { slug: string; size?: number }) {
  const Icon = icons[slug] ?? Cog;
  return <Icon size={size} strokeWidth={1.5} />;
}
