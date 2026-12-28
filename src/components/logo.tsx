import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={cn("h-9 w-9 shrink-0", className)}
    >
      <rect width="40" height="40" rx="13" fill="#16594a" />
      <path
        d="M20 8.5c1.25 6.4 4.85 10 11.25 11.25C24.85 21 21.25 24.6 20 31c-1.25-6.4-4.85-10-11.25-11.25C15.15 18.5 18.75 14.9 20 8.5Z"
        fill="#f5f0e6"
      />
      <circle cx="30.4" cy="10.2" r="2.6" fill="#e9a66f" />
    </svg>
  );
}

export function Logo({
  className,
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span
        className={cn(
          "font-display text-[1.35rem] leading-none font-medium tracking-tight",
          inverted ? "text-paper" : "text-ink",
        )}
      >
        Psikotes{" "}
        <span className={inverted ? "text-apricot" : "text-forest"}>Diri</span>
      </span>
    </span>
  );
}
