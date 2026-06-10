import {
  Compass,
  PenTool,
  Code2,
  LineChart,
  Sparkles,
  ShieldCheck,
  Users,
  Gauge,
  Target,
  HeartHandshake,
  type LucideIcon,
} from "lucide-react";

// Map the `icon` string names used in src/content/site.ts to lucide
// components. Add an entry here if you reference a new icon in the content.
const ICONS: Record<string, LucideIcon> = {
  Compass,
  PenTool,
  Code2,
  LineChart,
  Sparkles,
  ShieldCheck,
  Users,
  Gauge,
  Target,
  HeartHandshake,
};

export function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Cmp = ICONS[name] ?? Sparkles;
  // Decorative: the section heading already conveys meaning to screen readers.
  return <Cmp className={className} aria-hidden="true" strokeWidth={1.5} />;
}
