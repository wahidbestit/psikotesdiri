import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  HeartHandshake,
  ShieldCheck,
  Video,
} from "lucide-react";
import { ProfessionalDirectory } from "@/components/professional-directory";
import { SectionHeader } from "@/components/ui";
import { PROFESSIONALS } from "@/content/professionals";
import { formatRupiah } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Konseling online",
  description:
    "Temukan psikolog dan mentor yang cocok, lalu pesan sesi video 50 menit dengan jadwal yang fleksibel.",
};

const STEPS = [
  {
    title: "Pilih profesional",
    body: "Saring berdasarkan topik, pendekatan, dan rentang harga. Baca profil sebelum memutuskan.",
    icon: HeartHandshake,
  },
  {
    title: "Tentukan jadwal",
    body: "Pilih tanggal dan jam yang tersedia. Sesi berlangsung 50 menit melalui video call.",
    icon: CalendarCheck,
  },
  {
    title: "Mulai sesi",
    body: "Setelah konfirmasi, kamu akan menerima tautan sesi. Cari tempat privat yang nyaman.",
    icon: Video,
  },
];

export default function CounselingPage() {
  const lowestPrice = Math.min(...PROFESSIONALS.map((item) => item.price));

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-apricot-soft/60 blur-3xl"
        />
        <div className="container-x relative py-14 sm:py-20">
          <div className="max-w-3xl animate-fade-up">
            <p className="eyebrow">Konseling online</p>
            <h1 className="mt-4 text-[2.6rem] leading-[1.03] sm:text-[3.7rem]">
              Ruang aman untuk bercerita,
              <br className="hidden sm:block" /> kapan pun kamu siap.
            </h1>
            <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-muted">
              Bertemu psikolog atau mentor dari tempat yang kamu nyaman. Tidak perlu
              menyiapkan kata-kata yang sempurna — cukup datang sebagai dirimu.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-[0.72rem] font-semibold text-ink">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper/70 px-3 py-1.5">
                <Video className="h-3.5 w-3.5 text-forest" /> Sesi video 50 menit
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper/70 px-3 py-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-forest" /> Psikolog terverifikasi
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper/70 px-3 py-1.5">
                <HeartHandshake className="h-3.5 w-3.5 text-forest" /> Mulai{" "}
                {formatRupiah(lowestPrice)}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-12 sm:py-16" id="direktori">
        <SectionHeader
          eyebrow="Direktori"
          title="Pilih pendamping yang terasa cocok."
          description="Kecocokan dengan terapis adalah salah satu faktor terpenting dalam konseling. Tidak apa-apa jika kamu perlu mencoba lebih dari satu."
        />
        <div className="mt-8">
          <ProfessionalDirectory professionals={PROFESSIONALS} />
        </div>
      </section>

      <section className="border-y border-line bg-paper/50 py-14 sm:py-20">
        <div className="container-x">
          <SectionHeader
            eyebrow="Cara kerja"
            title="Sederhana, privat, tanpa tekanan."
            description="Kamu bisa berhenti atau menjadwal ulang kapan saja. Semua sesi berlangsung online melalui tautan video pribadi."
          />
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <div key={step.title} className="card p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage/60 text-forest">
                    <step.icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-2xl text-line-strong">0{index + 1}</span>
                </div>
                <h3 className="mt-5 font-display text-xl">{step.title}</h3>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-14 sm:py-20">
        <div className="grid gap-8 rounded-[2.2rem] border border-line bg-paper/70 p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="eyebrow">Catatan penting</p>
            <h2 className="mt-3 font-display text-2xl leading-tight sm:text-3xl">
              Konseling bukan hanya untuk saat “sudah parah”.
            </h2>
            <p className="mt-3 max-w-lg text-[0.9rem] leading-relaxed text-muted">
              Kamu bisa datang untuk hal-hal yang terasa kecil: kebingungan arah,
              kelelahan yang menetap, atau sekadar ingin memahami diri lebih baik.
              Layanan ini bukan pengganti layanan gawat darurat.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/tes" className="btn btn-secondary">
                Belum yakin? Mulai dari tes gratis
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/tentang#faq" className="btn btn-ghost text-[0.82rem]">
                Baca pertanyaan umum
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-clay/20 bg-clay-soft/60 p-5">
            <p className="text-[0.78rem] font-semibold text-clay">Jika dalam krisis</p>
            <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted">
              Hubungi 119 ext. 8 atau layanan kesehatan jiwa terdekat. Jika ada risiko
              menyakiti diri, segera hubungi bantuan darurat atau orang terdekat yang
              bisa menemanimu.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
