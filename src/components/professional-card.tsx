import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Star } from "lucide-react";
import { Avatar } from "@/components/ui";
import type { Professional } from "@/lib/types";
import { cn, formatRupiah } from "@/lib/utils";

export function StarRating({ rating, count }: { rating: number; count?: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[0.72rem] font-semibold text-ink">
      <Star className="h-3.5 w-3.5 fill-apricot text-apricot" aria-hidden="true" />
      {rating.toLocaleString("id-ID", { minimumFractionDigits: 1 })}
      {typeof count === "number" && (
        <span className="font-medium text-muted">({count})</span>
      )}
    </span>
  );
}

export function ProfessionalCard({
  professional,
  compact = false,
}: {
  professional: Professional;
  compact?: boolean;
}) {
  return (
    <Link
      href={`/konseling/${professional.slug}`}
      className={cn(
        "card group flex flex-col transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-soft",
        compact ? "p-5" : "p-6",
      )}
    >
      <div className="flex items-start gap-4">
        <Avatar name={professional.name} accent={professional.accent} size={compact ? "md" : "lg"} />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-[1.2rem] leading-tight">
                {professional.name}
              </h3>
              <p className="mt-1 flex items-center gap-1 text-[0.72rem] font-medium text-muted">
                <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-forest" />
                {professional.title}
              </p>
            </div>
            <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-forest" />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <StarRating rating={professional.rating} count={professional.reviewCount} />
            <span className="text-[0.68rem] text-muted">
              · {professional.experienceYears} tahun pengalaman
            </span>
          </div>
        </div>
      </div>

      {!compact && (
        <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-muted">
          {professional.bio}
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-1.5">
        {professional.focus.slice(0, 3).map((item) => (
          <span key={item} className="chip">
            {item}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-line/70 pt-4">
        <span className="text-[0.7rem] text-muted">
          Mulai dari{" "}
          <span className="text-sm font-bold text-ink">{formatRupiah(professional.price)}</span>
          <span className="text-[0.65rem]"> /sesi 50 menit</span>
        </span>
        <span className="text-[0.72rem] font-semibold text-forest">Lihat profil</span>
      </div>
    </Link>
  );
}
