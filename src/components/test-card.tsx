import Link from "next/link";
import { ArrowUpRight, Clock, ListChecks } from "lucide-react";
import { TestIcon } from "@/components/test-icon";
import type { PsyTest } from "@/lib/types";
import { ACCENT, cn } from "@/lib/utils";

export function TestCard({ test }: { test: PsyTest }) {
  const accent = ACCENT[test.accent];

  return (
    <Link
      href={`/tes/${test.slug}`}
      className="card group relative flex flex-col overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_2px_4px_rgba(23,35,30,0.04),0_24px_48px_-20px_rgba(23,35,30,0.22)]"
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-50 blur-2xl transition-opacity duration-300 group-hover:opacity-80",
          accent.soft,
        )}
      />
      <div className="relative flex items-start justify-between">
        <span
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-2xl",
            accent.soft,
            test.accent === "sage" ? "text-forest" : accent.text,
          )}
        >
          <TestIcon icon={test.icon} className="h-6 w-6" />
        </span>
        <ArrowUpRight className="h-4 w-4 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-forest" />
      </div>

      <p className="relative mt-6 text-[0.66rem] font-bold tracking-[0.14em] text-muted uppercase">
        {test.category}
      </p>
      <h3 className="relative mt-2 font-display text-[1.45rem] leading-tight">
        {test.title}
      </h3>
      <p className="relative mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
        {test.tagline}
      </p>

      <div className="relative mt-auto flex items-center gap-4 border-t border-line/70 pt-5 text-[0.7rem] font-medium text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" />
          {test.durationMin} menit
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ListChecks className="h-3.5 w-3.5" />
          {test.questions.length} pertanyaan
        </span>
        <span className="ml-auto rounded-full bg-sage/60 px-2.5 py-1 text-[0.62rem] font-bold tracking-wide text-forest uppercase">
          Gratis
        </span>
      </div>
    </Link>
  );
}
