import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock,
  HeartHandshake,
  Sparkles,
} from "lucide-react";
import { ArticleCard } from "@/components/article-card";
import { TestIcon } from "@/components/test-icon";
import { ARTICLES, getArticle } from "@/content/articles";
import { SITE } from "@/content/site";
import { getTest } from "@/content/tests";
import { ACCENT, cn, formatShortDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

const TEST_FOR_CATEGORY: Record<string, string> = {
  Stres: "tingkat-stres",
  Burnout: "burnout-kerja",
  Kecemasan: "tingkat-kecemasan",
  Kepribadian: "kepribadian-big-five",
  Karier: "kepribadian-big-five",
  Relasi: "kepribadian-big-five",
  "Gaya hidup": "tingkat-stres",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Artikel tidak ditemukan" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const accent = ACCENT[article.accent];
  const related = ARTICLES.filter(
    (item) => item.slug !== article.slug && item.category === article.category,
  )
    .concat(ARTICLES.filter((item) => item.slug !== article.slug))
    .filter((item, index, list) => list.findIndex((entry) => entry.slug === item.slug) === index)
    .slice(0, 3);

  const test = getTest(TEST_FOR_CATEGORY[article.category] ?? "tingkat-stres");

  return (
    <>
      <article>
        <section className={cn("grain relative overflow-hidden border-b border-line", accent.softer)}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-10 h-64 w-64 rounded-full border border-ink/10"
          />
          <div className="container-x relative py-9 sm:py-12">
            <Link
              href="/artikel"
              className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-ink/70 transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Semua artikel
            </Link>

            <div className="mt-6 max-w-3xl">
              <span className="inline-flex items-center rounded-full bg-paper/80 px-3 py-1.5 text-[0.62rem] font-bold tracking-[0.12em] text-ink uppercase backdrop-blur">
                {article.category}
              </span>
              <h1 className="mt-4 text-[2.15rem] leading-[1.06] sm:text-[3rem]">
                {article.title}
              </h1>
              <p className="mt-4 max-w-2xl text-[0.98rem] leading-relaxed text-ink/75">
                {article.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.74rem] font-medium text-ink/60">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {formatShortDate(article.date)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readMin} menit baca
                </span>
                <span>Tim Psikotes Diri</span>
              </div>
            </div>
          </div>
        </section>

        <div className="container-x py-10 sm:py-14">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start lg:gap-14">
            <div className="article-body max-w-2xl">
              {article.sections.map((section, index) => (
                <section key={index}>
                  {section.heading && <h2>{section.heading}</h2>}
                  {section.paragraphs?.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}
                  {section.list && (
                    <ul>
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {section.quote && <blockquote>{section.quote}</blockquote>}
                </section>
              ))}

              <div className="mt-10 flex items-start gap-3 rounded-2xl border border-line bg-paper p-5">
                <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                <div>
                  <p className="text-[0.84rem] font-semibold text-ink">
                    Artikel ini bersifat edukatif
                  </p>
                  <p className="mt-1 text-[0.8rem] leading-relaxed text-muted">
                    Ia tidak menggantikan diagnosis atau terapi profesional. Jika kamu
                    merasa membutuhkan pendampingan, mencari bantuan adalah langkah yang
                    kuat.
                  </p>
                </div>
              </div>
            </div>

            <aside className="space-y-4 lg:sticky lg:top-24">
              {test && (
                <div className="card p-5">
                  <p className="text-[0.62rem] font-bold tracking-[0.12em] text-muted uppercase">
                    Tes terkait
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <span
                      className={cn(
                        "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
                        ACCENT[test.accent].soft,
                        ACCENT[test.accent].text,
                      )}
                    >
                      <TestIcon icon={test.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[0.88rem] font-semibold text-ink">
                        {test.shortTitle}
                      </p>
                      <p className="text-[0.68rem] text-muted">
                        {test.durationMin} menit · gratis
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-[0.78rem] leading-relaxed text-muted">
                    {test.tagline}
                  </p>
                  <Link
                    href={`/tes/${test.slug}`}
                    className="btn btn-primary mt-4 w-full py-2.5 text-[0.8rem]"
                  >
                    Lihat tes
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}

              <div className="card bg-forest-deep p-5 text-cream">
                <Sparkles className="h-5 w-5 text-apricot" />
                <p className="mt-3 font-display text-xl leading-snug">
                  Butuh ruang untuk bercerita?
                </p>
                <p className="mt-2 text-[0.78rem] leading-relaxed text-cream/65">
                  Psikolog dan mentor kami tersedia untuk sesi video privat.
                </p>
                <Link href="/konseling" className="btn btn-light mt-4 w-full py-2.5 text-[0.8rem]">
                  Cari psikolog
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="rounded-2xl border border-clay/20 bg-clay-soft/50 p-4">
                <p className="text-[0.7rem] font-bold text-clay">{SITE.crisis.label}</p>
                <p className="mt-1 text-[0.72rem] leading-relaxed text-[#6d3a2c]">
                  {SITE.crisis.text}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <section className="border-t border-line bg-paper/50 py-12 sm:py-16">
        <div className="container-x">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Lanjut membaca</p>
              <h2 className="mt-2 text-2xl sm:text-3xl">Bacaan lain untukmu</h2>
            </div>
            <Link
              href="/artikel"
              className="hidden items-center gap-1 text-[0.78rem] font-semibold text-forest sm:flex"
            >
              Semua artikel
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-6 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ArticleCard key={item.slug} article={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
