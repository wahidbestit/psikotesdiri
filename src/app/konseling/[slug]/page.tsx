import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  GraduationCap,
  Languages,
  Quote,
  ShieldCheck,
  Sparkles,
  Video,
} from "lucide-react";
import { BookingPicker } from "@/components/booking-picker";
import { ProfessionalCard, StarRating } from "@/components/professional-card";
import { Avatar } from "@/components/ui";
import { PROFESSIONALS, getProfessional } from "@/content/professionals";
import { readDb } from "@/lib/db";
import { ACCENT, cn, formatRupiah } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const professional = getProfessional(slug);
  if (!professional) return { title: "Psikolog tidak ditemukan" };
  return {
    title: `${professional.name} — ${professional.title}`,
    description: professional.bio,
  };
}

export default async function ProfessionalPage({ params }: Params) {
  const { slug } = await params;
  const professional = getProfessional(slug);
  if (!professional) notFound();

  const db = await readDb();
  const booked: Record<string, string[]> = {};
  for (const booking of db.bookings) {
    if (booking.professionalSlug === professional.slug && booking.status !== "cancelled") {
      const list = booked[booking.date] ?? [];
      list.push(booking.time);
      booked[booking.date] = list;
    }
  }

  const accent = ACCENT[professional.accent];
  const related = PROFESSIONALS.filter(
    (item) =>
      item.slug !== professional.slug &&
      item.focus.some((focus) => professional.focus.includes(focus)),
  ).slice(0, 3);
  const fallbackRelated =
    related.length > 0
      ? related
      : PROFESSIONALS.filter((item) => item.slug !== professional.slug).slice(0, 3);

  return (
    <>
      <section className={cn("grain relative overflow-hidden border-b border-line", accent.softer)}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-10 h-64 w-64 rounded-full border border-ink/10"
        />
        <div className="container-x relative py-9 sm:py-12">
          <Link
            href="/konseling"
            className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-ink/70 transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Semua psikolog
          </Link>

          <div className="mt-7 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <Avatar
                name={professional.name}
                accent={professional.accent}
                size="xl"
                className="ring-4 ring-paper/70"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-paper/70 px-2.5 py-1 text-[0.62rem] font-bold tracking-wide text-forest uppercase backdrop-blur">
                    <BadgeCheck className="h-3 w-3" />
                    Terverifikasi
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-paper/70 px-2.5 py-1 text-[0.62rem] font-semibold text-ink/70 backdrop-blur">
                    <Video className="h-3 w-3" />
                    Online
                  </span>
                </div>
                <h1 className="mt-3 text-[2.2rem] leading-none sm:text-[2.8rem]">
                  {professional.name}
                </h1>
                <p className="mt-2 text-[0.9rem] font-medium text-ink/70">
                  {professional.title}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <StarRating rating={professional.rating} count={professional.reviewCount} />
                  <span className="text-[0.7rem] text-muted">
                    {professional.experienceYears} tahun pengalaman
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {professional.focus.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-paper/70 px-2.5 py-1 text-[0.68rem] font-semibold text-ink/75 backdrop-blur"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="card bg-paper/90 p-5">
              <p className="text-[0.62rem] font-bold tracking-[0.12em] text-muted uppercase">
                Tarif per sesi
              </p>
              <p className="mt-1 font-display text-3xl">
                {formatRupiah(professional.price)}
              </p>
              <p className="text-[0.7rem] text-muted">50 menit · video call</p>

              <dl className="mt-4 space-y-2.5 border-y border-line/80 py-4 text-[0.76rem]">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted">Pendekatan</dt>
                  <dd className="text-right font-semibold text-ink">{professional.approach}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted">Bahasa</dt>
                  <dd className="font-semibold text-ink">{professional.languages.join(", ")}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted">Format</dt>
                  <dd className="font-semibold text-ink">Sesi video privat</dd>
                </div>
              </dl>

              <a href="#jadwal" className="btn btn-primary mt-4 w-full py-3">
                Pilih jadwal
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-14">
          <div className="min-w-0">
            <p className="eyebrow">Tentang</p>
            <h2 className="mt-3 font-display text-2xl">Mengenal {professional.name.split(" ")[0]}</h2>
            <p className="mt-3 text-[0.95rem] leading-[1.85] text-ink/80">
              {professional.bio}
            </p>

            <blockquote className="mt-6 rounded-2xl border-l-2 border-apricot bg-paper/70 p-5">
              <Quote className="h-4 w-4 text-apricot" />
              <p className="mt-2 font-display text-lg leading-snug italic text-ink/85">
                “{professional.quote}”
              </p>
            </blockquote>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-paper/60 p-4">
                <div className="flex items-center gap-2 text-forest">
                  <GraduationCap className="h-4 w-4" />
                  <p className="text-[0.66rem] font-bold tracking-[0.1em] uppercase">
                    Pendidikan
                  </p>
                </div>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-ink/80">
                  {professional.education}
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-paper/60 p-4">
                <div className="flex items-center gap-2 text-forest">
                  <Languages className="h-4 w-4" />
                  <p className="text-[0.66rem] font-bold tracking-[0.1em] uppercase">
                    Bahasa sesi
                  </p>
                </div>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-ink/80">
                  {professional.languages.join(" · ")}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <p className="eyebrow">Area pendampingan</p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {professional.focus.map((focus) => (
                  <li key={focus} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage/70 text-forest">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-[0.86rem] text-ink/80">{focus}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <p className="eyebrow">Cara sesi berlangsung</p>
              <ol className="mt-4 space-y-4">
                {[
                  ["Kenalan & tujuan", "Sesi dimulai dengan membicarakan apa yang ingin kamu dapatkan. Kamu tidak perlu menyiapkan cerita yang rapi."],
                  ["Eksplorasi bersama", "Kamu diajak memahami pola, perasaan, dan kebutuhan di balik situasi yang kamu alami."],
                  ["Langkah lanjut", "Di akhir sesi, kamu akan menyepakati satu atau dua langkah kecil yang realistis."],
                ].map(([title, body], index) => (
                  <li key={title} className="flex gap-4">
                    <span className="font-display text-xl text-forest">0{index + 1}</span>
                    <div>
                      <p className="text-[0.9rem] font-semibold text-ink">{title}</p>
                      <p className="mt-1 text-[0.82rem] leading-relaxed text-muted">{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-line bg-paper/60 p-5">
              <ShieldCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-forest" />
              <div>
                <p className="text-[0.84rem] font-semibold text-ink">Kerahasiaan sesi</p>
                <p className="mt-1 text-[0.78rem] leading-relaxed text-muted">
                  Apa yang kamu ceritakan dalam sesi bersifat rahasia. Psikolog terikat
                  kode etik profesi, dengan pengecualian kondisi yang membahayakan
                  keselamatan.
                </p>
              </div>
            </div>
          </div>

          <div id="jadwal" className="min-w-0 scroll-mt-24 lg:sticky lg:top-24">
            <BookingPicker
              professionalSlug={professional.slug}
              price={professional.price}
              booked={booked}
            />
            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-line bg-paper/60 p-4">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-apricot" />
              <p className="text-[0.72rem] leading-relaxed text-muted">
                Belum pernah konseling? Kamu bisa memulai dengan tes gratis dan
                membawa hasilnya ke sesi pertama.
                <Link href="/tes" className="ml-1 font-semibold text-forest">
                  Mulai tes
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper/50 py-14 sm:py-20">
        <div className="container-x">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Mungkin juga cocok</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl">
                Profesional lain dengan area serupa
              </h2>
            </div>
            <Link
              href="/konseling"
              className="hidden items-center gap-1 text-[0.78rem] font-semibold text-forest sm:flex"
            >
              Lihat semua
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {fallbackRelated.map((item) => (
              <ProfessionalCard key={item.slug} professional={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
