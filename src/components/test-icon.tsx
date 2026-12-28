import { Compass, Flame, Waves, Wind } from "lucide-react";
import type { PsyTest } from "@/lib/types";

const ICONS = {
  waves: Waves,
  flame: Flame,
  wind: Wind,
  compass: Compass,
} as const;

export function TestIcon({
  icon,
  className,
}: {
  icon: PsyTest["icon"];
  className?: string;
}) {
  const Icon = ICONS[icon];
  return <Icon className={className} strokeWidth={1.6} aria-hidden="true" />;
}
