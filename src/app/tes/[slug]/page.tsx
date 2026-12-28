import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  FileText,
  ListChecks,
  Lock,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { TestIcon } from "@/components/test-icon";
import { TESTS, getTest } from "@/content/tests";
import { SITE } from "@/content/site";
import { ACCENT, cn, formatRupiah } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const test = getTest(slug);
  if (!test) return { title: "Tes tidak ditemukan" };
  return {
    title: test.title,
    description: test.description,
  };
}

export default async function TestDetailPage({ params }: Params) {
  const { slug } = await params;
  const test = getTest(slug);
  if (!test) notFound();

  const accent = ACCENT[test.accent];
  const related = TESTS.filter((item) => item.slug !== test.slug).slice(0, 3);

  return (
    <>
      <section className={cn("grain relative overflow-hidden border-b border-line", accent.softer)}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-20 h-80 w-80 rounded-full border border-ink/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 h-56 w-56 rounded-full bg-paper/40 blur-2xl"
        />
        <div className="container-x relative py-9 sm:py-12">
          <Link
            href="/tes"
            className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-ink/70 transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Semua tes
          </Link>

          <div className="mt-7 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div className="animate-fade-up">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-paper/80 text-forest shadow-[0_1px_2px_rgba(23,35,30,0.06)] backdrop-blur">
                  <TestIcon icon={test.icon} className="h-6 w-6" />
                </span>
                <span className="rounded-full bg-paper/70 px-3 py-1.5 text-[0.62rem] font-bold tracking-[0.12em] text-ink/70 uppercase backdrop-blur">
                  {test.category}
                </span>
              </div>

              <h1 className="mt-6 text-[2.4rem] leading-[1.02] sm:text-[3.2rem]">
                {test.title}
              </h1>
              <p className="mt-4 max-w-xl font-display text-xl leading-snug text-ink/75 italic">
                {test.tagline}
              </p>
              <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-ink/70">
                {test.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-paper/75 px-3 py-1.5 text-[0.72rem] font-semibold text-ink backdrop-blur">
                  <Clock className="h-3.5 w-3.5 text-forest" />
                  ± {test.durationMin} menit
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-paper/75 px-3 py-1.5 text-[0.72rem] font-semibold text-ink backdrop-blur">
                  <ListChecks className="h-3.5 w-3.5 text-forest" />
                  {test.questions.length} pertanyaan
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-paper/75 px-3 py-1.5 text-[0.72rem] font-semibold text-ink backdrop-blur">
                  <UserRound className="h-3.5 w-3.5 text-forest" />
                  Bisa anonim
                </span>
              </div>
            </div>

            <div className="card relative w-full scroll-mt-24 p-6 lg:sticky lg:top-24">
              <div className="flex items-center justify-between">
                <span className="chip bg-sage/70 text-forest">Gratis</span>
                <span className="text-[0.68rem] font-medium text-muted">
                  Laporan lengkap opsional {formatRupiah(SITE.reportPrice)}
                </span>
              </div>
              <p className="mt-5 font-display text-2xl leading-tight">
                Siap mengenal dirimu sedikit lebih dalam?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Jawab {test.questions.length} pertanyaan, lalu lihat ringkasan hasilmu
                langsung setelah selesai.
              </p>

              <dl className="mt-6 space-y-3 border-y border-line/80 py-4 text-[0.8rem]">
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Durasi</dt>
                  <dd className="font-semibold text-ink">± {test.durationMin} menit</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Jumlah soal</dt>
                  <dd className="font-semibold text-ink">{test.questions.length}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Akun</dt>
                  <dd className="font-semibold text-ink">Tidak wajib</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Privasi</dt>
                  <dd className="font-semibold text-ink">Bisa anonim</dd>
                </div>
              </dl>

              <Link
                href={`/tes/${test.slug}/mulai`}
                className="btn btn-primary mt-6 w-full py-3.5"
              >
                Mulai tes sekarang
                <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="mt-3 text-center text-[0.68rem] leading-relaxed text-muted">
                Dengan memulai, kamu memahami bahwa hasil tes ini bersifat edukatif.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <div className="max-w-2xl space-y-4 text-[0.96rem] leading-relaxed text-muted">
              {test.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10">
              <p className="eyebrow">Yang akan kamu dapat</p>
              <ul className="mt-5 space-y-3.5">
                {test.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage/70 text-forest">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-[0.92rem] leading-relaxed text-ink/85">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 rounded-3xl border border-line bg-paper/70 p-6">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4.5 w-4.5 text-forest" />
                <h2 className="font-display text-xl">Cara mengerjakannya</h2>
              </div>
              <ol className="mt-5 grid gap-4 sm:grid-cols-3">
                {[
                  ["Jawab jujur", "Pilih respons yang paling menggambarkan dirimu, bukan versi ideal."],
                  ["Satu per satu", "Satu pertanyaan per layar dengan progres yang jelas. Bisa kembali ke soal sebelumnya."],
                  ["Baca hasil", "Skor dihitung otomatis dan dijelaskan tanpa istilah yang rumit."],
                ].map(([title, body], index) => (
                  <li key={title}>
                    <span className="font-display text-lg text-forest">0{index + 1}</span>
                    <p className="mt-1 text-[0.84rem] font-semibold text-ink">{title}</p>
                    <p className="mt-1 text-[0.78rem] leading-relaxed text-muted">{body}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-10">
              <div className="flex items-center gap-2.5">
                <FileText className="h-4.5 w-4.5 text-forest" />
                <h2 className="font-display text-xl">Di dalam laporan lengkap</h2>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {test.reportExtras.map((section) => (
                  <div
                    key={section.title}
                    className="rounded-2xl border border-line bg-paper/60 p-4"
                  >
                    <div className="flex items-center gap-1.5 text-[0.62rem] font-bold tracking-[0.1em] text-muted uppercase">
                      <Lock className="h-3 w-3" />
                      Terkunci
                    </div>
                    <p className="mt-2 text-[0.84rem] font-semibold leading-snug text-ink">
                      {section.title}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[0.75rem] leading-relaxed text-muted">
                Laporan lengkap tersedia setelah tes dengan biaya{" "}
                {formatRupiah(SITE.reportPrice)}. Ringkasan hasil tetap gratis.
              </p>
            </div>

            <div className="mt-10 rounded-2xl border border-clay/20 bg-clay-soft/50 p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-clay" />
                <div>
                  <p className="text-[0.84rem] font-semibold text-ink">Catatan penting</p>
                  <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted">
                    {test.disclaimer}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="card p-6">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-forest" />
                <p className="text-sm font-semibold text-ink">Privasimu dijaga</p>
              </div>
              <p className="mt-2.5 text-[0.8rem] leading-relaxed text-muted">
                Jawaban tes disimpan dalam bentuk terenkripsi. Kamu bisa memilih mode
                anonim agar namamu tidak ditampilkan pada hasil.
              </p>
            </div>

            <div className="card p-6">
              <p className="text-[0.62rem] font-bold tracking-[0.12em] text-muted uppercase">
                Cocok untuk
              </p>
              <p className="mt-2.5 text-[0.92rem] leading-relaxed text-ink">
                {test.audience}
              </p>
            </div>

            <div className="card p-6">
              <p className="text-[0.62rem] font-bold tracking-[0.12em] text-muted uppercase">
                Tes lainnya
              </p>
              <ul className="mt-3 divide-y divide-line/70">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/tes/${item.slug}`}
                      className="group flex items-center gap-3 py-3"
                    >
                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                          ACCENT[item.accent].soft,
                          item.accent === "sage" ? "text-forest" : ACCENT[item.accent].text,
                        )}
                      >
                        <TestIcon icon={item.icon} className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[0.82rem] font-semibold text-ink group-hover:text-forest">
                          {item.shortTitle}
                        </span>
                        <span className="text-[0.68rem] text-muted">
                          {item.durationMin} menit · {item.questions.length} soal
                        </span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
