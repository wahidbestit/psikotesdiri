import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Sparkles } from "lucide-react";
import { ArticleCard } from "@/components/article-card";
import { ArticleCatalog } from "@/components/article-catalog";
import { ARTICLES } from "@/content/articles";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Artikel & Edukasi",
  description:
    "Bacaan psikologi yang hangat dan praktis: stres, burnout, kecemasan, kepribadian, dan relasi.",
};

export default function ArticlesPage() {
  const articles = [...ARTICLES].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  const [featured, ...rest] = articles;
  const topics = [...new Set(articles.map((article) => article.category))];

  return (
    <>
      <section className="grain relative overflow-hidden border-b border-line bg-sage/50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-8 h-64 w-64 rounded-full border border-ink/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 left-1/3 h-40 w-40 rounded-full bg-paper/40"
        />
        <div className="container-x relative py-12 sm:py-16">
          <div className="max-w-2xl">
            <p className="eyebrow">
              <BookOpen className="h-3.5 w-3.5" />
              Ruang baca
            </p>
            <h1 className="mt-4 text-[2.5rem] leading-[1.02] sm:text-[3.4rem]">
              Belajar memahami diri, satu bacaan kecil.
            </h1>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/70">
              Artikel yang ditulis bersama praktisi psikologi. Tidak menggurui, tidak
              menghakimi — hanya teman berpikir untuk hari-hari yang terasa berat.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {topics.map((topic) => (
                <span key={topic} className="chip bg-paper/70">
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-12 sm:py-16">
        {featured && (
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <ArticleCard article={featured} featured />
            <div className="lg:pl-4">
              <p className="eyebrow">Pilihan editor</p>
              <h2 className="mt-3 text-[1.9rem] leading-[1.1] sm:text-[2.3rem]">
                {featured.title}
              </h2>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-muted">
                {featured.excerpt}
              </p>
              <Link
                href={`/artikel/${featured.slug}`}
                className="btn btn-primary mt-6"
              >
                Baca selengkapnya
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <p className="mt-4 text-[0.72rem] text-muted">
                {featured.readMin} menit baca · {featured.category}
              </p>
            </div>
          </div>
        )}

        <div className="mt-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Arsip bacaan</p>
              <h2 className="mt-2 text-2xl sm:text-3xl">Jelajahi sesuai kebutuhanmu</h2>
            </div>
            <p className="text-[0.76rem] text-muted">{rest.length} artikel</p>
          </div>

          <div className="mt-6">
            <ArticleCatalog articles={rest} />
          </div>
        </div>

        <div className="mt-14 overflow-hidden rounded-[2rem] border border-line bg-forest-deep p-7 text-cream sm:p-10">
          <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="inline-flex items-center gap-2 text-[0.66rem] font-bold tracking-[0.14em] uppercase text-cream/60">
                <Sparkles className="h-3.5 w-3.5 text-apricot" />
                Dari membaca ke mengenal
              </p>
              <h2 className="mt-3 font-display text-2xl leading-tight sm:text-3xl">
                Bacaan membantu. Tes membuatnya lebih personal.
              </h2>
              <p className="mt-2 max-w-xl text-[0.86rem] leading-relaxed text-cream/65">
                Coba satu asesmen singkat untuk melihat gambaran dirimu, lalu kembali ke
                artikel yang paling relevan dengan hasilmu.
              </p>
            </div>
            <Link href="/tes" className="btn btn-light shrink-0">
              Mulai tes gratis
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-6 border-t border-cream/15 pt-4 text-[0.66rem] leading-relaxed text-cream/45">
            {SITE.crisis.label} {SITE.crisis.text}
          </p>
        </div>
      </section>
    </>
  );
}
