import {
  Bed,
  Car,
  Compass,
  Heart,
  Leaf,
  Map,
  Utensils,
  Wifi,
  type LucideIcon,
} from "lucide-react";

/* Lets the content file in src/data/site.ts refer to an icon by name. */
const icons: Record<string, LucideIcon> = {
  bed: Bed,
  car: Car,
  compass: Compass,
  heart: Heart,
  leaf: Leaf,
  map: Map,
  utensils: Utensils,
  wifi: Wifi,
};

const Icon = ({ name, className = "" }: { name: string; className?: string }) => {
  const Glyph = icons[name] ?? Leaf;
  return <Glyph className={className} aria-hidden="true" />;
};

export default Icon;
