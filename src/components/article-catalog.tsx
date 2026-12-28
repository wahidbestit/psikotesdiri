"use client";

import { useState } from "react";
import { ArticleCard } from "@/components/article-card";
import type { Article } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ArticleCatalog({ articles }: { articles: Article[] }) {
  const categories = ["Semua", ...new Set(articles.map((article) => article.category))];
  const [active, setActive] = useState("Semua");
  const visible =
    active === "Semua"
      ? articles
      : articles.filter((article) => article.category === active);

  return (
    <div>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            aria-pressed={active === category}
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-1.5 text-[0.76rem] font-semibold transition-colors",
              active === category
                ? "border-forest bg-forest text-paper"
                : "border-line bg-paper text-muted hover:border-line-strong hover:text-ink",
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-7 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="mt-8 rounded-2xl border border-line bg-paper/60 p-6 text-center text-sm text-muted">
          Belum ada artikel di kategori ini.
        </p>
      )}
    </div>
  );
}
