import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  HeartHandshake,
  Info,
  Lock,
  LockOpen,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { ResultShare } from "@/components/result-share";
import { SaveResultButton } from "@/components/save-result-button";
import { Avatar, ScoreRing, TraitBar } from "@/components/ui";
import { getArticle } from "@/content/articles";
import { PROFESSIONALS } from "@/content/professionals";
import { SITE } from "@/content/site";
import { getTest } from "@/content/tests";
import { readDb } from "@/lib/db";
import { findArchetype, findBand } from "@/lib/score";
import { getCurrentUser } from "@/lib/session";
import type { ComputedDimension, PsyTest } from "@/lib/types";
import { ACCENT, TONE, cn, formatDate, formatRupiah } from "@/lib/utils";

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ unlocked?: string }>;
};

export const metadata: Metadata = {
  title: "Hasil asesmen",
  robots: { index: false, follow: false },
};

const BAND_BAR: Record<string, string> = {
  calm: "bg-sage-deep",
  watch: "bg-apricot",
  alert: "bg-clay",
  neutral: "bg-lilac-deep",
};

function BandGauge({
  test,
  percent,
}: {
  test: PsyTest;
  percent: number;
}) {
  if (test.scoring.kind !== "scale") return null;
  const bands = test.scoring.bands;
  const maxRaw = Math.max(...bands.map((band) => band.max));

  return (
    <div className="mt-7">
      <div className="flex items-end justify-between text-[0.65rem] font-semibold tracking-wide text-muted uppercase">
        <span>Rendah</span>
        <span>Tinggi</span>
      </div>
      <div className="relative mt-3">
        <div className="flex h-2.5 gap-0.5 overflow-hidden rounded-full">
          {bands.map((band) => (
            <div
              key={band.id}
              className={cn("h-full", BAND_BAR[band.tone])}
              style={{
                width: `${((band.max - band.min + 1) / (maxRaw + 1)) * 100}%`,
              }}
            />
          ))}
        </div>
        <span
          className="absolute -top-1.5 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-[3px] border-paper bg-ink shadow-sm"
          style={{ left: `${Math.max(2, Math.min(98, percent))}%` }}
          aria-hidden="true"
        />
      </div>
      <div className="mt-2 flex items-center justify-between text-[0.65rem] font-medium text-muted">
        {bands.map((band) => (
          <span key={band.id}>{band.label}</span>
        ))}
      </div>
    </div>
  );
}

export default async function ResultPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const { unlocked: unlockedParam } = await searchParams;

  const db = await readDb();
  const result = db.results.find((item) => item.id === id);
  if (!result) notFound();

  const test = getTest(result.testSlug);
  if (!test) notFound();

  const user = await getCurrentUser();
  const computed = result.computed;
  const band = findBand(test, computed.bandId);
  const archetype = findArchetype(test, computed.archetypeKey);
  const accent = ACCENT[test.accent];
  const tone = TONE[computed.tone];

  const isOwner = Boolean(user && result.userId === user.id);
  const canClaim = !result.userId && !result.anonymous;
  const isProfile = computed.kind === "profile";

  const ranked: ComputedDimension[] = [...computed.dimensions].sort(
    (a, b) => b.percent - a.percent,
  );
  const topTraits = ranked.slice(0, 2);

  const articleSlugs = isProfile
    ? ["mengenal-big-five", "quarter-life-crisis"]
    : [band?.articleSlug ?? "mengelola-stres-sehari-hari", "batas-sehat"];
  const articles = Array.from(
    new Set(articleSlugs.map((slug) => getArticle(slug)).filter(Boolean)),
  ).slice(0, 2) as NonNullable<ReturnType<typeof getArticle>>[];

  const proByTest: Record<string, string> = {
    "tingkat-stres": "ratna-prameswari",
    "burnout-kerja": "bagas-nugraha",
    "tingkat-kecemasan": "nadia-rahmawati",
    "kepribadian-big-five": "bagas-nugraha",
  };
  const professional =
    PROFESSIONALS.find((item) => item.slug === proByTest[test.slug]) ?? PROFESSIONALS[0];

  const actions = band
    ? band.actions
    : [
        "Pilih satu kekuatan utama yang ingin kamu pakai minggu ini.",
        "Kenali satu situasi yang paling menguras energimu, lalu buat satu penyesuaian kecil.",
        "Tanyakan pada satu orang tepercaya: kekuatan apa yang paling terasa dariku?",
      ];

  return (
    <>
      <section
        className={cn(
          "grain relative overflow-hidden border-b border-line",
          accent.softer,
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full border border-ink/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-paper/40 blur-2xl"
        />
        <div className="container-x relative py-9 sm:py-12">
          <Link
            href={user ? "/dashboard" : "/tes"}
            className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-ink/70 transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {user ? "Kembali ke dashboard" : "Semua tes"}
          </Link>

          {unlockedParam === "1" && result.unlocked && (
            <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-forest/20 bg-paper/80 px-4 py-3 text-[0.8rem] font-medium text-forest">
              <Check className="h-4 w-4" />
              Laporan lengkap berhasil dibuka. Terima kasih sudah mempercayakan
              proses ini.
            </div>
          )}

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="animate-fade-up">
              <p className="eyebrow">Hasil {test.shortTitle}</p>
              <h1 className="mt-3 max-w-2xl text-[2.3rem] leading-[1.05] sm:text-[3.2rem]">
                {computed.headline}
              </h1>
              <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-ink/70">
                {computed.subline}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "inline-flex items-center rounded-full px-3 py-1.5 text-[0.68rem] font-bold tracking-wide uppercase",
                    tone.className,
                  )}
                >
                  {isProfile ? "Profil" : `Kategori ${band?.label ?? ""}`}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-paper/75 px-3 py-1.5 text-[0.68rem] font-semibold text-ink/75 backdrop-blur">
                  <CalendarDays className="h-3 w-3" />
                  {formatDate(result.createdAt)}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-paper/75 px-3 py-1.5 text-[0.68rem] font-semibold text-ink/75 backdrop-blur">
                  <UserRound className="h-3 w-3" />
                  {result.anonymous ? "Sahabat Anonim" : result.displayName}
                </span>
                {isOwner && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-forest px-3 py-1.5 text-[0.68rem] font-semibold text-paper">
                    <Check className="h-3 w-3" />
                    Tersimpan di akunmu
                  </span>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={`/konseling/${professional.slug}`}
                  className="btn btn-primary px-5 py-3"
                >
                  Bicarakan dengan psikolog
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <ResultShare
                  data={{
                    title: test.title,
                    headline: computed.headline,
                    subline: computed.subline,
                    percent: computed.total.percent,
                    scoreText: `${computed.total.score}/${computed.total.max}`,
                    bandLabel: band?.label ?? "Profil Big Five",
                    tone: computed.tone,
                    name: result.displayName,
                    anonymous: result.anonymous,
                    date: formatDate(result.createdAt),
                    traits: isProfile
                      ? ranked.slice(0, 3).map((dimension) => ({
                          label: dimension.label,
                          percent: dimension.percent,
                        }))
                      : [],
                  }}
                />
                {canClaim && user && <SaveResultButton resultId={result.id} />}
                {canClaim && !user && (
                  <Link
                    href={`/daftar?klaim=${result.id}`}
                    className="btn btn-secondary px-4 py-2.5 text-[0.78rem]"
                  >
                    Simpan hasil ke akun
                  </Link>
                )}
              </div>
            </div>

            <div className="card bg-paper/90 p-5 sm:p-6">
              <div className="flex items-center gap-5">
                <ScoreRing
                  percent={computed.total.percent}
                  caption={isProfile ? "rata-rata" : (band?.label ?? "skor")}
                  tone={computed.tone}
                  size={140}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[0.62rem] font-bold tracking-[0.12em] text-muted uppercase">
                    {isProfile ? "Rata-rata dimensi" : "Skor total"}
                  </p>
                  <p className="mt-1 font-display text-[1.7rem] leading-none">
                    {isProfile
                      ? `${computed.total.percent}%`
                      : `${computed.total.score} / ${computed.total.max}`}
                  </p>
                  <p className="mt-2 text-[0.75rem] leading-relaxed text-muted">
                    {isProfile
                      ? `${topTraits[0]?.label ?? ""} menonjol dalam profilmu.`
                      : `Skor kamu berada di kategori ${band?.label.toLowerCase() ?? "—"}.`}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3 border-t border-line/80 pt-4">
                {isProfile
                  ? topTraits.map((dimension) => (
                      <TraitBar
                        key={dimension.key}
                        label={dimension.label}
                        percent={dimension.percent}
                        level={dimension.level}
                      />
                    ))
                  : (
                      <BandGauge test={test} percent={computed.total.percent} />
                    )}
                <div className="flex items-center justify-between pt-1 text-[0.66rem] text-muted">
                  <span>ID hasil</span>
                  <span className="font-mono tracking-wide">{result.ref}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-12">
          <div className="space-y-6">
            <article className="card p-6 sm:p-8">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-forest" />
                <h2 className="font-display text-xl">Apa arti hasil ini</h2>
              </div>
              <p className="mt-4 text-[0.98rem] leading-[1.85] text-ink/80">
                {band?.summary ?? archetype?.description}
              </p>

              {computed.dimensions.length > 0 && (
                <div className="mt-7 rounded-2xl bg-cream/70 p-5">
                  <p className="text-[0.66rem] font-bold tracking-[0.12em] text-muted uppercase">
                    {isProfile ? "Lima dimensi" : "Rincian dimensi"}
                  </p>
                  <div className="mt-4 space-y-4">
                    {computed.dimensions.map((dimension) => (
                      <div key={dimension.key}>
                        <TraitBar
                          label={dimension.label}
                          sublabel={test.scoring.kind === "profile" ? dimension.short : undefined}
                          percent={dimension.percent}
                          level={dimension.level}
                        />
                        <p className="mt-1.5 text-[0.7rem] leading-relaxed text-muted">
                          {test.scoring.kind === "profile"
                            ? test.traitNotes?.[dimension.key] &&
                              (dimension.level === "Rendah"
                                ? test.traitNotes[dimension.key].low
                                : test.traitNotes[dimension.key].high)
                            : test.scoring.dimensions?.find(
                                (item) => item.key === dimension.key,
                              )?.description}
                        </p>
                      </div>
                    ))}
                  </div>
                  {!isProfile && (
                    <p className="mt-4 text-[0.68rem] leading-relaxed text-muted">
                      Semakin tinggi skor kelelahan emosional dan sinisme, semakin besar
                      beban yang kamu bawa. Sebaliknya, skor efektivitas diri yang tinggi
                      menunjukkan rasa mampu yang masih terjaga.
                    </p>
                  )}
                </div>
              )}

              {isProfile && topTraits.length === 2 && (
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {topTraits.map((dimension) => {
                    const note = test.traitNotes?.[dimension.key];
                    if (!note) return null;
                    return (
                      <div
                        key={dimension.key}
                        className="rounded-2xl border border-line bg-cream/50 p-4"
                      >
                        <p className="text-[0.8rem] font-semibold text-ink">
                          {dimension.label}
                        </p>
                        <p className="mt-1.5 text-[0.76rem] leading-relaxed text-muted">
                          {dimension.level === "Rendah" ? note.low : note.high}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </article>

            {band && (
              <>
                <article className="card p-6 sm:p-8">
                  <h2 className="font-display text-xl">Yang mungkin kamu rasakan</h2>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-1">
                    {band.signs.map((sign) => (
                      <li key={sign} className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mist text-muted">
                          <Check className="h-3 w-3" />
                        </span>
                        <span className="text-[0.88rem] leading-relaxed text-ink/80">
                          {sign}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>

                <div className="grid gap-4 sm:grid-cols-2">
                  <article className="card p-6">
                    <h2 className="font-display text-lg">Yang sudah berjalan baik</h2>
                    <ul className="mt-3 space-y-2.5">
                      {band.strengths.map((strength) => (
                        <li
                          key={strength}
                          className="flex items-start gap-2 text-[0.84rem] leading-relaxed text-ink/80"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" />
                          {strength}
                        </li>
                      ))}
                    </ul>
                  </article>
                  <article className="card p-6">
                    <h2 className="font-display text-lg">Yang layak dirawat</h2>
                    <ul className="mt-3 space-y-2.5">
                      {band.growth.map((growth) => (
                        <li
                          key={growth}
                          className="flex items-start gap-2 text-[0.84rem] leading-relaxed text-ink/80"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-apricot" />
                          {growth}
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </>
            )}

            <article className="grain relative overflow-hidden rounded-3xl bg-forest-deep p-6 text-paper sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-10 h-48 w-48 rounded-full border border-paper/10"
              />
              <p className="eyebrow text-apricot">Langkah kecil</p>
              <h2 className="mt-3 font-display text-2xl text-paper">
                Yang bisa kamu coba minggu ini
              </h2>
              <ol className="mt-5 space-y-3.5">
                {actions.map((action, index) => (
                  <li key={action} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-paper/10 text-[0.7rem] font-bold text-apricot">
                      {index + 1}
                    </span>
                    <span className="text-[0.88rem] leading-relaxed text-sage/90">
                      {action}
                    </span>
                  </li>
                ))}
              </ol>
              <Link
                href={`/konseling/${professional.slug}`}
                className="mt-6 inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-apricot hover:text-paper"
              >
                Dampingi prosesnya bersama psikolog
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </article>

            <section id="laporan" className="scroll-mt-24">
              {result.unlocked ? (
                <div className="card overflow-hidden">
                  <div className="flex items-center justify-between border-b border-line bg-sage/35 px-6 py-5 sm:px-8">
                    <div className="flex items-center gap-2.5">
                      <LockOpen className="h-4.5 w-4.5 text-forest" />
                      <h2 className="font-display text-xl">Laporan lengkap</h2>
                    </div>
                    <span className="rounded-full bg-forest px-3 py-1 text-[0.62rem] font-bold tracking-wide text-paper uppercase">
                      Terbuka
                    </span>
                  </div>
                  <div className="divide-y divide-line/80">
                    {test.reportExtras.map((section) => (
                      <div key={section.title} className="p-6 sm:p-8">
                        <h3 className="font-display text-lg">{section.title}</h3>
                        <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">
                          {section.body}
                        </p>
                        {section.points && (
                          <ul className="mt-3 space-y-2">
                            {section.points.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2 text-[0.82rem] leading-relaxed text-ink/75"
                              >
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" />
                                {point}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                  {isProfile && (
                    <div className="border-t border-line p-6 sm:p-8">
                      <h3 className="font-display text-lg">Catatan untuk setiap dimensi</h3>
                      <div className="mt-4 space-y-4">
                        {computed.dimensions.map((dimension) => {
                          const note = test.traitNotes?.[dimension.key];
                          if (!note) return null;
                          return (
                            <div
                              key={dimension.key}
                              className="rounded-2xl border border-line/80 bg-cream/50 p-4"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <p className="text-[0.84rem] font-semibold text-ink">
                                  {dimension.label}
                                </p>
                                <span className="text-[0.66rem] font-semibold text-muted">
                                  {dimension.percent}% · {dimension.level}
                                </span>
                              </div>
                              <p className="mt-1.5 text-[0.78rem] leading-relaxed text-muted">
                                {dimension.level === "Rendah" ? note.low : note.high}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                  <div className="flex items-center gap-2 border-t border-line bg-cream/60 px-6 py-4 text-[0.7rem] text-muted sm:px-8">
                    <ShieldCheck className="h-3.5 w-3.5 text-forest" />
                    Laporan ini terhubung dengan tautan hasilmu. Simpan tautannya atau
                    masuk ke akun untuk mengaksesnya kembali.
                  </div>
                </div>
              ) : (
                <div className="card overflow-hidden">
                  <div className="flex items-center justify-between border-b border-line px-6 py-5 sm:px-8">
                    <div className="flex items-center gap-2.5">
                      <Lock className="h-4.5 w-4.5 text-muted" />
                      <h2 className="font-display text-xl">Laporan lengkap</h2>
                    </div>
                    <span className="chip">Opsional</span>
                  </div>
                  <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr]">
                    <div>
                      <h3 className="font-display text-2xl leading-tight">
                        Pahami pola di balik hasilmu
                      </h3>
                      <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">
                        Ringkasan gratis sudah membantumu melihat gambaran besar.
                        Laporan lengkap membawa kamu lebih jauh ke detail dan rencana
                        tindakan.
                      </p>
                      <ul className="mt-5 space-y-3">
                        {test.reportExtras.map((section) => (
                          <li key={section.title} className="flex items-start gap-2.5">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage/70 text-forest">
                              <Check className="h-3 w-3" />
                            </span>
                            <span className="text-[0.84rem] font-medium text-ink">
                              {section.title}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative overflow-hidden rounded-2xl border border-line bg-cream/60 p-5">
                      <div className="pointer-events-none space-y-2 opacity-40 select-none blur-[3px]" aria-hidden="true">
                        <div className="h-3 w-2/3 rounded-full bg-ink/20" />
                        <div className="h-2.5 w-full rounded-full bg-ink/10" />
                        <div className="h-2.5 w-5/6 rounded-full bg-ink/10" />
                        <div className="h-2.5 w-full rounded-full bg-ink/10" />
                        <div className="mt-5 h-2.5 w-4/5 rounded-full bg-ink/10" />
                        <div className="h-2.5 w-full rounded-full bg-ink/10" />
                        <div className="h-2.5 w-3/4 rounded-full bg-ink/10" />
                      </div>
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-cream/30 p-4 text-center backdrop-blur-[1px]">
                        <Lock className="h-5 w-5 text-forest" />
                        <p className="mt-2 text-[0.76rem] font-semibold text-ink">
                          Analisis mendalam menantimu
                        </p>
                        <p className="mt-1 text-[0.66rem] text-muted">
                          Sekali bayar · akses permanen
                        </p>
                        <Link
                          href={`/checkout?type=report&report=${result.id}`}
                          className="btn btn-primary mt-4 px-4 py-2.5 text-[0.76rem]"
                        >
                          Buka laporan · {formatRupiah(SITE.reportPrice)}
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="border-t border-line bg-cream/50 px-6 py-3 text-[0.66rem] leading-relaxed text-muted sm:px-8">
                    Pembayaran pada versi demo ini disimulasikan. Tidak ada transaksi
                    uang nyata.
                  </div>
                </div>
              )}
            </section>

            <section>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">Bacaan</p>
                  <h2 className="mt-2 font-display text-2xl">Menemani langkah berikutnya</h2>
                </div>
                <Link
                  href="/artikel"
                  className="hidden items-center gap-1 text-[0.78rem] font-semibold text-forest sm:flex"
                >
                  Semua artikel
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {articles.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/artikel/${article.slug}`}
                    className="group flex gap-4 rounded-2xl border border-line bg-paper/70 p-4 transition-colors hover:border-line-strong hover:bg-paper"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sage/60 text-forest">
                      <BookOpen className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.6rem] font-bold tracking-[0.1em] text-muted uppercase">
                        {article.category} · {article.readMin} menit
                      </span>
                      <span className="mt-1 block text-[0.86rem] leading-snug font-semibold text-ink group-hover:text-forest">
                        {article.title}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            <div className="rounded-2xl border border-line bg-paper/60 p-5">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
                <p className="text-[0.76rem] leading-relaxed text-muted">
                  {test.disclaimer} Hasil ini bukan diagnosis dan tidak menggantikan
                  asesmen profesional.
                </p>
              </div>
            </div>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24">
            {!result.unlocked ? (
              <div className="grain relative overflow-hidden rounded-3xl bg-forest-deep p-6 text-paper">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-8 h-40 w-40 rounded-full border border-paper/10"
                />
                <p className="eyebrow text-apricot">Laporan lengkap</p>
                <h2 className="mt-3 font-display text-2xl text-paper">
                  Buka analisis mendalam
                </h2>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-sage/75">
                  Detail dimensi, rencana tindakan terstruktur, dan panduan kapan
                  mencari dukungan profesional.
                </p>
                <div className="mt-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[0.62rem] tracking-wide text-sage/60 uppercase">
                      Sekali bayar
                    </p>
                    <p className="font-display text-2xl">{formatRupiah(SITE.reportPrice)}</p>
                  </div>
                  <Link
                    href={`/checkout?type=report&report=${result.id}`}
                    className="btn btn-light px-4 py-2.5 text-[0.76rem]"
                  >
                    Buka sekarang
                  </Link>
                </div>
              </div>
            ) : (
              <div className="card p-5">
                <div className="flex items-center gap-2">
                  <LockOpen className="h-4 w-4 text-forest" />
                  <p className="text-sm font-semibold text-ink">Laporan lengkap terbuka</p>
                </div>
                <p className="mt-2 text-[0.78rem] leading-relaxed text-muted">
                  Kamu bisa membaca ulang analisis dan rencana tindakan kapan saja
                  melalui tautan hasil ini.
                </p>
                <a
                  href="#laporan"
                  className="mt-3 inline-flex items-center gap-1.5 text-[0.76rem] font-semibold text-forest"
                >
                  Ke laporan lengkap
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}

            <div className="card p-5">
              <p className="text-[0.62rem] font-bold tracking-[0.12em] text-muted uppercase">
                Langkah lanjut
              </p>
              <h2 className="mt-2 font-display text-xl leading-snug">
                Butuh ruang untuk membicarakannya?
              </h2>
              <p className="mt-2 text-[0.8rem] leading-relaxed text-muted">
                Kamu tidak harus memproses hasil ini sendirian. Pilih psikolog yang
                cocok dan tentukan jadwal sesi video 50 menit.
              </p>
              <div className="mt-4 flex items-center gap-3 rounded-2xl bg-cream/70 p-3">
                <Avatar name={professional.name} accent={professional.accent} size="md" />
                <div className="min-w-0">
                  <p className="truncate text-[0.82rem] font-semibold text-ink">
                    {professional.name}
                  </p>
                  <p className="truncate text-[0.68rem] text-muted">{professional.title}</p>
                </div>
                <span className="ml-auto shrink-0 text-[0.68rem] font-semibold text-forest">
                  {formatRupiah(professional.price)}
                </span>
              </div>
              <Link
                href={`/konseling/${professional.slug}`}
                className="btn btn-secondary mt-4 w-full"
              >
                <HeartHandshake className="h-4 w-4" />
                Lihat psikolog
              </Link>
            </div>

            <div className="card p-5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-forest" />
                <p className="text-sm font-semibold text-ink">Privasimu</p>
              </div>
              <p className="mt-2 text-[0.76rem] leading-relaxed text-muted">
                Hasil ini hanya dapat dibuka melalui tautan unik. Jawabanmu disimpan
                terenkripsi dan tidak ditampilkan kepada publik.
              </p>
              <Link
                href="/tentang#privasi"
                className="mt-3 inline-flex items-center gap-1 text-[0.72rem] font-semibold text-forest"
              >
                Pelajari kebijakan data
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="rounded-2xl border border-clay/20 bg-clay-soft/60 p-4">
              <p className="text-[0.72rem] font-semibold text-clay">
                Jika kamu merasa tidak aman
              </p>
              <p className="mt-1 text-[0.7rem] leading-relaxed text-muted">
                Hubungi 119 ext. 8 atau layanan kesehatan jiwa terdekat. Kamu juga bisa
                meminta seseorang yang kamu percaya untuk menemanimu.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
