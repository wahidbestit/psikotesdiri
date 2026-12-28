import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Check,
  Clock,
  Lock,
  Plus,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  UserRound,
  Video,
} from "lucide-react";
import { ArticleCard } from "@/components/article-card";
import { ProfessionalCard } from "@/components/professional-card";
import { TestCard } from "@/components/test-card";
import { TestIcon } from "@/components/test-icon";
import { Avatar, ScoreRing, SectionHeader, StatBlock } from "@/components/ui";
import { ARTICLES } from "@/content/articles";
import { PROFESSIONALS } from "@/content/professionals";
import { FAQS, TESTIMONIALS } from "@/content/testimonials";
import { SITE } from "@/content/site";
import { TESTS } from "@/content/tests";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    title: "Pilih asesmen",
    body: "Empat tes singkat untuk memetakan stres, burnout, kecemasan, dan kepribadianmu.",
  },
  {
    title: "Jawab dengan jujur",
    body: "Satu pertanyaan per layar, tanpa distraksi. Bisa dikerjakan anonim tanpa akun.",
  },
  {
    title: "Dapatkan insight",
    body: "Ringkasan hasil, penjelasan yang membumi, dan langkah kecil yang bisa langsung dicoba.",
  },
];

export default function HomePage() {
  const [featuredArticle, ...otherArticles] = ARTICLES;

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-32 h-[26rem] w-[26rem] rounded-full bg-sage/60 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 right-0 h-[22rem] w-[22rem] rounded-full bg-apricot-soft/70 blur-3xl"
        />

        <div className="container-x relative grid gap-14 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-10 lg:pb-24 lg:pt-20">
          <div className="animate-fade-up">
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-apricot" />
              Asesmen psikologi mandiri
            </span>
            <h1 className="mt-5 text-[2.85rem] leading-[1.02] sm:text-[3.9rem] lg:text-[4.5rem]">
              Kenali dirimu,
              <br />
              <span className="relative inline-block italic text-forest">
                pelan-pelan.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 240 16"
                  className="absolute -bottom-2 left-0 h-3 w-full text-apricot"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M3 11c46-7 104-9 234-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="mt-7 max-w-lg text-[1.02rem] leading-relaxed text-muted">
              Asesmen psikologi yang hangat dan tervalidasi untuk membantumu memahami
              stres, burnout, kecemasan, dan cara unikmu bekerja — lalu terhubung
              dengan dukungan yang tepat.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/tes" className="btn btn-primary px-6 py-3.5">
                Mulai tes gratis
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/konseling" className="btn btn-secondary px-6 py-3.5">
                Kenali layanan konseling
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[0.76rem] font-medium text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-forest" /> Gratis
              </span>
              <span className="inline-flex items-center gap-1.5">
                <UserRound className="h-3.5 w-3.5 text-forest" /> Bisa anonim
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-forest" /> 3–7 menit
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-forest" /> Jawaban terenkripsi
              </span>
            </div>

            <div className="mt-9 flex items-center gap-4 border-t border-line pt-6">
              <div className="flex -space-x-2.5">
                {TESTIMONIALS.slice(0, 4).map((person) => (
                  <Avatar
                    key={person.name}
                    name={person.name}
                    accent={person.accent}
                    size="sm"
                    className="ring-2 ring-cream"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-3.5 w-3.5 fill-apricot text-apricot"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-1 text-xs font-bold text-ink">4,9</span>
                </div>
                <p className="mt-1 text-[0.72rem] text-muted">
                  Dari 1.200+ refleksi yang sudah diselesaikan
                </p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[27rem] animate-fade-up delay-2 lg:max-w-[28rem]">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rotate-3 rounded-[2.8rem] bg-sage/70"
            />
            <div className="relative rounded-[2.2rem] border border-line bg-paper p-5 shadow-[0_2px_4px_rgba(23,35,30,0.04),0_36px_70px_-28px_rgba(23,35,30,0.35)] sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage text-forest">
                    <TestIcon icon="waves" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[0.66rem] font-bold tracking-[0.12em] text-muted uppercase">
                      Hasil tes
                    </p>
                    <p className="mt-0.5 font-display text-lg leading-none">
                      Tingkat Stres
                    </p>
                  </div>
                </div>
                <span className="chip bg-cream/80">5 menit</span>
              </div>

              <div className="mt-6 flex items-center gap-5 rounded-3xl bg-cream/70 p-4">
                <ScoreRing percent={62} tone="watch" caption="Zona waspada" size={128} />
                <div className="min-w-0 flex-1">
                  <p className="text-[0.68rem] font-semibold text-muted">Skor stres</p>
                  <p className="mt-1 font-display text-2xl leading-none text-ink">24 / 40</p>
                  <div className="mt-4 space-y-2">
                    {[
                      { label: "Tenang", width: "34%", color: "bg-sage-deep" },
                      { label: "Waspada", width: "62%", color: "bg-apricot" },
                      { label: "Tinggi", width: "26%", color: "bg-clay/70" },
                    ].map((band) => (
                      <div key={band.label} className="flex items-center gap-2">
                        <span className="w-14 text-[0.6rem] font-medium text-muted">
                          {band.label}
                        </span>
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-mist">
                          <div
                            className={cn("h-full rounded-full", band.color)}
                            style={{ width: band.width }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex gap-3 rounded-2xl border border-sage-deep/40 bg-sage/40 p-4">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                <p className="text-[0.78rem] leading-relaxed text-forest-deep">
                  <span className="font-semibold">Insight:</span> tubuhmu mulai
                  memberi sinyal kelelahan. Satu jeda kecil hari ini bisa membantu.
                </p>
              </div>

              <div className="mt-5 border-t border-line/80 pt-4">
                <div className="flex items-center justify-between text-[0.68rem] font-medium text-muted">
                  <span>Pertanyaan 10 dari 10</span>
                  <span className="text-forest">Selesai</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-mist">
                  <div className="h-full w-full rounded-full bg-forest" />
                </div>
              </div>
            </div>

            <div className="absolute -right-4 -top-8 hidden w-40 rotate-2 rounded-2xl border border-line bg-paper p-3.5 shadow-soft sm:block">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-apricot-soft text-[#8a4e22]">
                  <CalendarCheck className="h-3.5 w-3.5" />
                </span>
                <p className="text-[0.6rem] font-bold tracking-wider text-muted uppercase">
                  Langkah lanjut
                </p>
              </div>
              <p className="mt-2.5 text-[0.72rem] leading-snug font-semibold text-ink">
                Konseling dengan psikolog, mulai Rp175rb
              </p>
            </div>

            <div className="absolute -bottom-5 -left-4 hidden items-center gap-2 rounded-full border border-line bg-paper px-4 py-2.5 shadow-soft sm:flex">
              <ShieldCheck className="h-4 w-4 text-forest" />
              <span className="text-[0.7rem] font-semibold text-ink">
                Privat & bisa anonim
              </span>
            </div>
          </div>
        </div>

        <div className="container-x relative">
          <div className="grid grid-cols-2 gap-6 border-y border-line py-6 sm:grid-cols-4">
            {SITE.stats.map((stat) => (
              <StatBlock key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16 sm:py-24">
        <SectionHeader
          eyebrow="Mulai dari sini"
          title={
            <>
              Satu pertanyaan sederhana
              <br className="hidden sm:block" /> bisa membuka banyak hal.
            </>
          }
          description="Semua asesmen gratis, singkat, dan ditulis dengan bahasa yang tidak menghakimi. Pilih yang paling dekat dengan apa yang sedang kamu rasakan."
          action={{ href: "/tes", label: "Lihat semua tes" }}
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TESTS.map((test) => (
            <TestCard key={test.slug} test={test} />
          ))}
        </div>
      </section>

      <section className="container-x pb-16 sm:pb-24">
        <div className="grain relative overflow-hidden rounded-[2.5rem] bg-forest-deep px-6 py-14 text-paper sm:px-10 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -right-20 h-80 w-80 rounded-full border border-paper/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-forest/60 blur-3xl"
          />
          <div className="relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <p className="eyebrow text-apricot">Cara kerjanya</p>
              <h2 className="mt-4 text-3xl leading-[1.1] text-paper sm:text-[2.7rem]">
                Dari penasaran,
                <br />
                jadi lebih paham.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-sage/80">
                Tidak perlu menyiapkan apa pun. Cukup lima menit, ruang yang tenang,
                dan kejujuran pada diri sendiri.
              </p>
              <Link href="/tes" className="btn btn-light mt-7">
                Mulai tes pertamamu
                <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="mt-5 flex items-center gap-2 text-[0.7rem] text-sage/60">
                <Lock className="h-3.5 w-3.5" />
                Hasilmu privat dan bisa diakses kembali lewat tautan.
              </p>
            </div>

            <ol className="relative space-y-0">
              {STEPS.map((step, index) => (
                <li
                  key={step.title}
                  className={cn(
                    "flex gap-5 py-6",
                    index !== STEPS.length - 1 && "border-b border-paper/12",
                  )}
                >
                  <span className="font-display text-3xl leading-none text-apricot/80">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-paper">{step.title}</h3>
                    <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-sage/70">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper/50 py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow">Konseling online</p>
            <h2 className="mt-4 text-3xl leading-[1.1] sm:text-[2.7rem]">
              Ngobrol dengan psikolog,
              <br className="hidden sm:block" /> tanpa harus keluar rumah.
            </h2>
            <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-muted">
              Ketika hasil tes memunculkan hal yang ingin kamu dalami, kamu tidak harus
              memprosesnya sendirian. Pilih psikolog atau mentor yang cocok, lalu
              tentukan jadwal sesi video 50 menit.
            </p>

            <ul className="mt-7 space-y-4">
              {[
                {
                  icon: Video,
                  title: "Sesi video privat",
                  body: "Bertemu dari tempat yang nyaman, dengan ruang yang aman untuk bercerita.",
                },
                {
                  icon: ShieldCheck,
                  title: "Psikolog terverifikasi",
                  body: "Profil mencantumkan pendidikan, spesialisasi, dan pendekatan yang dipakai.",
                },
                {
                  icon: CalendarCheck,
                  title: "Jadwal yang fleksibel",
                  body: "Pilih tanggal dan jam yang cocok, termasuk selepas jam kerja.",
                },
              ].map((item) => (
                <li key={item.title} className="flex gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sage/60 text-forest">
                    <item.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{item.title}</p>
                    <p className="mt-1 max-w-sm text-[0.82rem] leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <Link href="/konseling" className="btn btn-primary mt-8">
              Lihat semua psikolog
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {PROFESSIONALS.slice(0, 2).map((professional) => (
              <ProfessionalCard key={professional.slug} professional={professional} compact />
            ))}
            <div className="card flex flex-col justify-between bg-apricot-soft/50 p-5 sm:col-span-2 lg:col-span-1 xl:col-span-2">
              <div className="flex items-start gap-3">
                <Quote className="h-5 w-5 shrink-0 text-[#8a4e22]" />
                <p className="font-display text-lg leading-snug text-ink">
                  “Aku butuh tempat bercerita yang tidak menghakimi. Ternyata sesi
                  pertama sudah cukup membuatku merasa lebih ringan.”
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-[0.72rem] font-semibold text-[#8a4e22]">
                  — Pengguna konseling, 28 tahun
                </p>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-3 w-3 fill-[#8a4e22] text-[#8a4e22]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-16 sm:py-24">
        <SectionHeader
          eyebrow="Bacaan"
          title="Menemani proses mengenal diri."
          description="Artikel pendek tentang kesehatan mental, karier, dan relasi — ditulis dengan bahasa yang membumi."
          action={{ href: "/artikel", label: "Semua artikel" }}
        />
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[featuredArticle, ...otherArticles.slice(0, 2)].map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      <section className="bg-sage/30 py-16 sm:py-24">
        <div className="container-x">
          <SectionHeader
            align="center"
            eyebrow="Cerita mereka"
            title="Kadang, langkah kecil sudah cukup untuk mulai."
            description="Cerita-cerita ini dibagikan dengan izin. Setiap perjalanan punya ritmenya sendiri."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {TESTIMONIALS.map((person) => (
              <figure
                key={person.name}
                className="card relative flex h-full flex-col p-6 sm:p-7"
              >
                <Quote className="h-6 w-6 text-sage-deep" aria-hidden="true" />
                <blockquote className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink">
                  “{person.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line/70 pt-4">
                  <Avatar name={person.name} accent={person.accent} size="sm" />
                  <div>
                    <p className="text-[0.8rem] font-semibold text-ink">{person.name}</p>
                    <p className="text-[0.68rem] text-muted">{person.role}</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className="h-3 w-3 fill-apricot text-apricot"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16 sm:py-24" id="faq">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Pertanyaan umum</p>
            <h2 className="mt-4 text-3xl leading-[1.1] sm:text-[2.5rem]">
              Masih ada yang
              <br />
              ingin ditanyakan?
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Kami merangkum hal-hal yang paling sering ditanyakan tentang tes,
              privasi, dan konseling.
            </p>
            <Link
              href="/tentang"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest"
            >
              Pelajari metodologi kami
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {FAQS.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left [&::-webkit-details-marker]:hidden">
                  <span className="text-[0.95rem] font-semibold text-ink">
                    {faq.question}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line-strong text-muted transition-transform duration-300 group-open:rotate-45">
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </summary>
                <p className="mt-3 max-w-xl pr-10 text-sm leading-relaxed text-muted">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x pb-20 sm:pb-24">
        <div className="grain relative overflow-hidden rounded-[2.5rem] bg-apricot-soft px-6 py-14 text-center sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -left-16 h-56 w-56 rounded-full border border-ink/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 -bottom-24 h-72 w-72 rounded-full bg-paper/50"
          />
          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-paper/80 text-[#8a4e22]">
              <Sparkles className="h-5 w-5" />
            </span>
            <h2 className="mt-5 text-3xl leading-[1.08] sm:text-[3rem]">
              Kamu tidak harus punya semua jawaban untuk mulai.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[0.92rem] leading-relaxed text-[#6b4a31]">
              Ambil satu tes, baca hasilnya dengan hati terbuka, lalu pilih satu
              langkah kecil untuk hari ini.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/tes" className="btn btn-primary px-6 py-3.5">
                Mulai tes gratis
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/daftar" className="btn btn-secondary border-[#c98b57]/60 bg-paper/40 px-6 py-3.5">
                Buat akun untuk simpan hasil
              </Link>
            </div>
            <p className="mt-5 text-[0.7rem] text-[#7d5a40]">
              Sudah punya akun?{" "}
              <Link href="/masuk" className="font-semibold underline underline-offset-2">
                Masuk di sini
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
