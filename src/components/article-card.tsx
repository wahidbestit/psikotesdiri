import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Article } from "@/lib/types";
import { ACCENT, cn, formatShortDate } from "@/lib/utils";

export function ArticleCard({
  article,
  featured = false,
}: {
  article: Article;
  featured?: boolean;
}) {
  const accent = ACCENT[article.accent];

  return (
    <Link href={`/artikel/${article.slug}`} className="group flex flex-col">
      <div
        className={cn(
          "grain relative overflow-hidden rounded-[1.6rem] border border-line/60",
          accent.softer,
          featured ? "aspect-[16/11]" : "aspect-[16/10]",
        )}
      >
        <div
          aria-hidden="true"
          className="absolute -top-14 -right-12 h-44 w-44 rounded-full border border-ink/10"
        />
        <div
          aria-hidden="true"
          className="absolute -right-4 top-10 h-24 w-24 rounded-full bg-paper/50 backdrop-blur-sm"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-6 h-20 w-20 translate-y-1/2 rounded-full border border-ink/10"
        />
        <span className="absolute top-4 left-4 rounded-full bg-paper/85 px-3 py-1.5 text-[0.62rem] font-bold tracking-[0.12em] text-ink uppercase backdrop-blur-sm">
          {article.category}
        </span>
        <span className="absolute right-5 bottom-4 font-display text-[3.2rem] leading-none text-ink/15 italic select-none">
          {(article.readMin)}
          <span className="ml-1 text-base not-italic">mnt</span>
        </span>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <p className="text-[0.68rem] font-medium tracking-wide text-muted">
          {formatShortDate(article.date)} · {article.readMin} menit baca
        </p>
        <h3
          className={cn(
            "mt-2 font-display leading-snug transition-colors group-hover:text-forest",
            featured ? "text-[1.65rem]" : "text-[1.28rem]",
          )}
        >
          {article.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {article.excerpt}
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-forest">
          Baca artikel
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
