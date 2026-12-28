"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { ProfessionalCard } from "@/components/professional-card";
import type { Professional } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProfessionalDirectory({
  professionals,
}: {
  professionals: Professional[];
}) {
  const [active, setActive] = useState("Semua");
  const [query, setQuery] = useState("");

  const tags = useMemo(
    () => ["Semua", ...Array.from(new Set(professionals.flatMap((item) => item.focus)))],
    [professionals],
  );

  const filtered = professionals.filter((professional) => {
    const byTag = active === "Semua" || professional.focus.includes(active);
    const term = query.trim().toLowerCase();
    const byQuery =
      !term ||
      professional.name.toLowerCase().includes(term) ||
      professional.focus.some((focus) => focus.toLowerCase().includes(term));
    return byTag && byQuery;
  });

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-1">
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActive(tag)}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-2 text-[0.75rem] font-semibold transition-colors",
                active === tag
                  ? "border-forest bg-forest text-paper"
                  : "border-line bg-paper/70 text-muted hover:border-line-strong hover:text-ink",
              )}
            >
              {tag}
            </button>
          ))}
        </div>

        <label className="relative block w-full lg:w-64">
          <span className="sr-only">Cari psikolog</span>
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari nama atau spesialisasi"
            className="field py-2.5 pl-10 text-[0.82rem]"
          />
        </label>
      </div>

      <div className="mt-5 flex items-center gap-2 text-[0.72rem] text-muted">
        <SlidersHorizontal className="h-3.5 w-3.5" />
        Menampilkan {filtered.length} dari {professionals.length} profesional
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-line-strong bg-paper/50 px-6 py-14 text-center">
          <p className="font-display text-xl">Belum ada yang cocok</p>
          <p className="mt-2 text-sm text-muted">
            Coba kata kunci lain atau pilih topik “Semua”.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((professional) => (
            <ProfessionalCard key={professional.slug} professional={professional} />
          ))}
        </div>
      )}
    </div>
  );
}
