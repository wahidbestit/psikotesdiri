import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Database,
  EyeOff,
  FileCheck2,
  Fingerprint,
  FlaskConical,
  HeartHandshake,
  Lock,
  Mail,
  ShieldCheck,
  Users,
} from "lucide-react";
import { FAQS } from "@/content/testimonials";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Tentang & Metodologi",
  description:
    "Cara Psikotes Diri menyusun asesmen, menjaga privasi data psikologis, dan batasan layanan yang perlu kamu tahu.",
};

const PRINCIPLES = [
  {
    icon: FlaskConical,
    title: "Berbasis pendekatan yang diteliti",
    body: "Butir pertanyaan disusun mengacu pada kerangka yang banyak digunakan dalam literatur psikologi, lalu diadaptasi ke bahasa Indonesia yang mudah dipahami.",
  },
  {
    icon: EyeOff,
    title: "Tanpa penghakiman",
    body: "Hasil ditulis sebagai potret keadaan saat ini, bukan label permanen. Tidak ada kategori yang dimaksudkan untuk membuatmu merasa gagal.",
  },
  {
    icon: Users,
    title: "Manusia tetap di depan",
    body: "Tes membantu memetakan, tetapi keputusan dan pendampingan tetap milikmu bersama profesional. Kami tidak menggantikan psikolog.",
  },
];

const PRIVACY = [
  {
    icon: Lock,
    title: "Jawaban terenkripsi",
    body: "Jawaban mentah tes disimpan dalam bentuk terenkripsi (AES-256-GCM). Skor ringkas dipisahkan dari identitas saat mode anonim dipilih.",
  },
  {
    icon: Fingerprint,
    title: "Akses lewat tautan pribadi",
    body: "Halaman hasil tidak dapat ditemukan lewat pencarian dan hanya bisa dibuka dengan tautan hasil atau melalui akun pemiliknya.",
  },
  {
    icon: Database,
    title: "Kendali atas data",
    body: "Kamu dapat meminta penghapusan data dengan mengirim email ke halo@psikotesdiri.id. Kami menindaklanjuti sesuai prinsip UU PDP.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="grain relative overflow-hidden border-b border-line bg-sage/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-16 h-64 w-64 rounded-full border border-ink/10"
        />
        <div className="container-x relative py-12 sm:py-16">
          <div className="max-w-2xl">
            <p className="eyebrow">
              <HeartHandshake className="h-3.5 w-3.5" />
              Tentang kami
            </p>
            <h1 className="mt-4 text-[2.5rem] leading-[1.02] sm:text-[3.4rem]">
              Alat bantu mengenal diri, bukan penentu hidupmu.
            </h1>
            <p className="mt-4 text-[0.98rem] leading-relaxed text-ink/70">
              {SITE.name} dibangun untuk menjembatani rasa penasaran tentang diri sendiri
              dengan langkah yang lebih terarah — termasuk mencari bantuan profesional saat
              dibutuhkan.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a href="#metodologi" className="btn btn-primary text-[0.84rem]">
                Baca metodologi
              </a>
              <a href="#privasi" className="btn btn-secondary text-[0.84rem]">
                Kebijakan privasi
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="metodologi" className="container-x scroll-mt-24 py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="eyebrow">Metodologi</p>
            <h2 className="mt-3 text-3xl leading-tight sm:text-[2.5rem]">
              Bagaimana asesmen ini disusun
            </h2>
            <p className="mt-4 text-[0.92rem] leading-relaxed text-muted">
              Setiap tes mengikuti alur yang sama: pemilihan kerangka, adaptasi bahasa,
              penetapan bobot skor, dan penulisan interpretasi yang hati-hati. Semua
              perhitungan dilakukan di server, sehingga hasil tidak dapat dimanipulasi dari
              sisi pengguna.
            </p>

            <ol className="mt-7 space-y-5">
              {[
                [
                  "Kerangka & butir pertanyaan",
                  "Butir disusun dari dimensi yang relevan — misalnya tuntutan dan kendali untuk stres, atau kelelahan emosional untuk burnout.",
                ],
                [
                  "Adaptasi bahasa",
                  "Pernyataan diterjemahkan dan disesuaikan dengan konteks Indonesia, lalu diuji agar tidak ambigu atau menggiring jawaban.",
                ],
                [
                  "Skoring & pembalikan arah",
                  "Sebagian butir bersifat terbalik (reverse-coded) untuk mengurangi bias. Skor dihitung otomatis dan dikelompokkan ke kategori.",
                ],
                [
                  "Interpretasi & rekomendasi",
                  "Penjelasan hasil dirancang untuk memberi bahasa pada pengalamanmu, disertai langkah kecil dan kapan sebaiknya mencari bantuan.",
                ],
              ].map(([title, body], index) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest font-display text-sm text-paper">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-[0.92rem] font-semibold text-ink">{title}</p>
                    <p className="mt-1 text-[0.82rem] leading-relaxed text-muted">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-3">
            {PRINCIPLES.map((principle) => (
              <div key={principle.title} className="card flex gap-4 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sage/60 text-forest">
                  <principle.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[0.9rem] font-semibold text-ink">{principle.title}</p>
                  <p className="mt-1.5 text-[0.82rem] leading-relaxed text-muted">
                    {principle.body}
                  </p>
                </div>
              </div>
            ))}

            <div className="rounded-2xl border border-apricot/40 bg-apricot-soft/50 p-5">
              <div className="flex items-center gap-2 text-[#8a4e22]">
                <FileCheck2 className="h-4 w-4" />
                <p className="text-[0.7rem] font-bold tracking-[0.08em] uppercase">
                  Batasan yang perlu diketahui
                </p>
              </div>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-[#6b4a31]">
                Hasil asesmen mandiri tidak dapat menegakkan diagnosis. Jika kamu mengalami
                kesulitan tidur berkepanjangan, serangan panik, atau pikiran menyakiti diri,
                segera hubungi tenaga profesional atau layanan darurat.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="privasi" className="scroll-mt-24 border-y border-line bg-paper/60 py-12 sm:py-16">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">Privasi & data</p>
            <h2 className="mt-3 text-3xl leading-tight sm:text-[2.5rem]">
              Data psikologis adalah data paling pribadi.
            </h2>
            <p className="mt-4 text-[0.92rem] leading-relaxed text-muted">
              Kami memperlakukannya seperti itu. Prinsipnya sederhana: kumpulkan seperlunya,
              lindungi dengan serius, dan berikan kendali kepada pemiliknya.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {PRIVACY.map((item) => (
              <div key={item.title} className="card p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest/10 text-forest">
                  <item.icon className="h-4.5 w-4.5" />
                </span>
                <p className="mt-3 text-[0.9rem] font-semibold text-ink">{item.title}</p>
                <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 rounded-2xl border border-line bg-cream/60 p-5 sm:grid-cols-[auto_1fr] sm:items-start sm:p-6">
            <ShieldCheck className="h-6 w-6 text-forest" />
            <div>
              <p className="text-[0.88rem] font-semibold text-ink">
                Komitmen terhadap UU Perlindungan Data Pribadi
              </p>
              <p className="mt-1.5 text-[0.82rem] leading-relaxed text-muted">
                Kami hanya meminta data yang diperlukan untuk menjalankan layanan. Data
                tidak dijual atau dibagikan untuk iklan. Permintaan akses, koreksi, atau
                penghapusan data dapat dikirim ke{" "}
                <a href="mailto:halo@psikotesdiri.id" className="font-semibold text-forest">
                  halo@psikotesdiri.id
                </a>
                .
              </p>
              <p className="mt-2 text-[0.72rem] leading-relaxed text-muted">
                Catatan versi demo: situs ini menyimpan data pada penyimpanan lokal server
                pengembangan. Sebelum dipakai publik, data perlu dipindahkan ke basis data
                produksi dengan enkripsi dan pencadangan yang sesuai.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="container-x scroll-mt-24 py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Pertanyaan umum</p>
            <h2 className="mt-3 text-3xl leading-tight sm:text-[2.5rem]">
              Hal yang sering ditanyakan
            </h2>
            <p className="mt-4 text-[0.9rem] leading-relaxed text-muted">
              Tidak menemukan jawabanmu? Kirim pertanyaan ke{" "}
              <a href="mailto:halo@psikotesdiri.id" className="font-semibold text-forest">
                halo@psikotesdiri.id
              </a>
              . Kami membaca setiap pesan.
            </p>
            <div className="mt-6 flex items-start gap-2.5 rounded-2xl bg-clay-soft/50 p-4 text-[0.76rem] leading-relaxed text-[#6d3a2c]">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
              <span>
                <span className="font-bold">{SITE.crisis.label}</span> {SITE.crisis.text}
              </span>
            </div>
          </div>

          <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-paper">
            {FAQS.map((faq) => (
              <details key={faq.question} className="group px-5 py-4 sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.9rem] font-semibold text-ink marker:hidden">
                  {faq.question}
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[0.84rem] leading-relaxed text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 rounded-[2rem] bg-forest-deep p-7 text-cream sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div>
            <h2 className="font-display text-2xl leading-tight sm:text-3xl">
              Siap mengenal dirimu lebih dekat?
            </h2>
            <p className="mt-2 max-w-lg text-[0.86rem] leading-relaxed text-cream/65">
              Mulai dari tes gratis 5–10 menit. Tanpa akun, tanpa tekanan.
            </p>
          </div>
          <Link href="/tes" className="btn btn-light shrink-0">
            Pilih tes
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
