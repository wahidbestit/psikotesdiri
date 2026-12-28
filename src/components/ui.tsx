import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { ACCENT, cn, initials } from "@/lib/utils";
import type { Tone } from "@/lib/types";

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: { href: string; label: string };
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center sm:text-center",
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="mt-3 text-3xl leading-[1.1] sm:text-[2.6rem]">{title}</h2>
        {description && (
          <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted">
            {description}
          </p>
        )}
      </div>
      {action && (
        <Link
          href={action.href}
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-forest"
        >
          {action.label}
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      )}
    </div>
  );
}

const AVATAR_SIZES = {
  sm: "h-9 w-9 text-[0.65rem]",
  md: "h-12 w-12 text-sm",
  lg: "h-16 w-16 text-lg",
  xl: "h-24 w-24 text-2xl",
} as const;

export function Avatar({
  name,
  accent = "sage",
  size = "md",
  className,
}: {
  name: string;
  accent?: keyof typeof ACCENT;
  size?: keyof typeof AVATAR_SIZES;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-bold tracking-wide",
        ACCENT[accent].soft,
        accent === "sage" ? "text-forest" : ACCENT[accent].text,
        AVATAR_SIZES[size],
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}

const RING_COLORS: Record<Tone, string> = {
  calm: "#16594a",
  watch: "#d99355",
  alert: "#a94d36",
  neutral: "#9a86c2",
};

export function ScoreRing({
  percent,
  caption,
  value,
  tone = "calm",
  size = 152,
}: {
  percent: number;
  caption?: string;
  value?: string;
  tone?: Tone;
  size?: number;
}) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percent));
  const offset = circumference * (1 - clamped / 100);
  const color = RING_COLORS[tone];

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="#e7e0d2"
          strokeWidth="7"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 900ms cubic-bezier(0.22,1,0.36,1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display text-3xl leading-none font-medium text-ink">
          {value ?? `${clamped}%`}
        </span>
        {caption && (
          <span className="mt-1.5 max-w-[6.5rem] text-[0.62rem] leading-tight font-semibold tracking-wider text-muted uppercase">
            {caption}
          </span>
        )}
      </div>
    </div>
  );
}

export function TraitBar({
  label,
  sublabel,
  percent,
  level,
}: {
  label: string;
  sublabel?: string;
  percent: number;
  level?: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <span className="text-sm font-semibold text-ink">{label}</span>
          {sublabel && (
            <span className="ml-2 text-[0.68rem] font-medium text-muted">{sublabel}</span>
          )}
        </div>
        <span className="text-[0.72rem] font-semibold text-muted">
          {level ? `${level} · ` : ""}
          {percent}%
        </span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-mist">
        <div
          className="h-full rounded-full bg-forest transition-[width] duration-700 ease-out"
          style={{ width: `${Math.max(4, Math.min(100, percent))}%` }}
        />
      </div>
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="card flex flex-col items-center px-6 py-14 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sage/60 text-forest">
        {icon}
      </div>
      <h3 className="mt-5 font-display text-2xl">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function StatBlock({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-2xl leading-none font-medium text-ink sm:text-[1.7rem]">
        {value}
      </p>
      <p className="mt-1.5 text-[0.7rem] leading-snug text-muted">{label}</p>
    </div>
  );
}
