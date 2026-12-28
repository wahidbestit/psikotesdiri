import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock, Lock, Sparkles, UserRound } from "lucide-react";
import { TestCard } from "@/components/test-card";
import { TestIcon } from "@/components/test-icon";
import { TESTS } from "@/content/tests";
import { ACCENT, cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Tes psikotes",
  description:
    "Empat asesmen psikologi mandiri untuk memetakan stres, burnout, kecemasan, dan kepribadian. Gratis, singkat, dan bisa anonim.",
};

const GUIDES = [
  {
    slug: "burnout-kerja",
    label: "Kalau kamu lelah yang tak kunjung hilang",
    text: "Tes Burnout Kerja membantu memetakan kelelahan emosional, sinisme, dan rasa mampu.",
  },
  {
    slug: "tingkat-kecemasan",
    label: "Kalau pikiran sulit berhenti khawatir",
    text: "Tes Kecemasan melihat seberapa sering rasa waspada mengganggu keseharianmu.",
  },
  {
    slug: "kepribadian-big-five",
    label: "Kalau ingin memahami pola dirimu",
    text: "Tes Big Five memetakan lima dimensi kepribadian tanpa mengekotakmu dalam satu tipe.",
  },
];

export default function TestsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-sage/50 blur-3xl"
        />
        <div className="container-x relative py-14 sm:py-20">
          <div className="max-w-3xl animate-fade-up">
            <p className="eyebrow">Asesmen psikologi</p>
            <h1 className="mt-4 text-[2.6rem] leading-[1.03] sm:text-[3.6rem]">
              Pilih titik mulai yang paling dekat denganmu.
            </h1>
            <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-muted">
              Setiap tes dirancang singkat dan tidak menghakimi. Tidak ada jawaban
              benar atau salah — hanya kejujuran tentang apa yang sedang kamu rasakan.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.76rem] font-medium text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-forest" /> 3–7 menit per tes
              </span>
              <span className="inline-flex items-center gap-1.5">
                <UserRound className="h-3.5 w-3.5 text-forest" /> Bisa anonim
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-forest" /> Jawaban terenkripsi
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-12 sm:py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TESTS.map((test) => (
            <TestCard key={test.slug} test={test} />
          ))}
        </div>
      </section>

      <section className="container-x pb-16 sm:pb-24">
        <div className="rounded-[2.2rem] border border-line bg-paper/70 p-6 sm:p-9">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-apricot-soft text-[#8a4e22]">
              <Sparkles className="h-4.5 w-4.5" />
            </span>
            <div>
              <h2 className="font-display text-2xl">Belum yakin harus mulai dari mana?</h2>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted">
                Tidak apa-apa. Ini beberapa titik awal yang sering membantu orang lain.
              </p>
            </div>
          </div>

          <div className="mt-7 grid gap-3 md:grid-cols-3">
            {GUIDES.map((guide) => {
              const test = TESTS.find((item) => item.slug === guide.slug);
              if (!test) return null;
              return (
                <Link
                  key={guide.slug}
                  href={`/tes/${guide.slug}`}
                  className="group flex flex-col rounded-2xl border border-line bg-cream/60 p-5 transition-colors hover:border-forest/40 hover:bg-cream"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-xl",
                        ACCENT[test.accent].soft,
                        test.accent === "sage" ? "text-forest" : ACCENT[test.accent].text,
                      )}
                    >
                      <TestIcon icon={test.icon} className="h-4.5 w-4.5" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted transition-colors group-hover:text-forest" />
                  </div>
                  <p className="mt-4 text-[0.86rem] leading-snug font-semibold text-ink">
                    {guide.label}
                  </p>
                  <p className="mt-1.5 text-[0.78rem] leading-relaxed text-muted">
                    {guide.text}
                  </p>
                  <span className="mt-4 text-[0.72rem] font-semibold text-forest">
                    {test.shortTitle} →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        <p className="mt-8 text-center text-[0.75rem] leading-relaxed text-muted">
          Semua asesmen bersifat edukatif dan bukan diagnosis. Jika kamu membutuhkan
          bantuan segera, lihat informasi layanan darurat di bagian bawah halaman.
        </p>
      </section>
    </>
  );
}
