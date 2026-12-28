import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";
import { Logo } from "@/components/logo";
import { SITE } from "@/content/site";

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex-1 lg:grid lg:grid-cols-[0.95fr_1.05fr]">
      <div className="flex flex-col px-5 py-8 sm:px-10 sm:py-10">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="Psikotes Diri — beranda">
            <Logo />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[0.76rem] font-semibold text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Beranda
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          {children}
        </div>

        <p className="mx-auto w-full max-w-md text-[0.68rem] leading-relaxed text-muted">
          Dengan melanjutkan, kamu menyetujui{" "}
          <Link href="/tentang#privasi" className="font-semibold text-forest">
            kebijakan privasi
          </Link>{" "}
          dan ketentuan layanan {SITE.name}.
        </p>
      </div>

      <aside className="grain relative hidden overflow-hidden bg-forest-deep text-cream lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-20 h-80 w-80 rounded-full border border-cream/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full border border-cream/10"
        />

        <div className="relative p-12 xl:p-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-3 py-1.5 text-[0.66rem] font-bold tracking-[0.14em] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-apricot" />
            Ruang refleksi
          </span>
          <p className="mt-10 max-w-md font-display text-[2.4rem] leading-[1.12] xl:text-[2.9rem]">
            “Mengenal diri bukan tujuan akhir. Ia cara kita hadir lebih utuh di hidup
            sendiri.”
          </p>
          <p className="mt-5 text-[0.8rem] font-medium text-cream/60">
            Prinsip pendampingan {SITE.name}
          </p>
        </div>

        <div className="relative border-t border-cream/15 p-12 xl:p-16">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <p className="font-display text-3xl leading-none">12.400+</p>
              <p className="mt-2 text-[0.72rem] text-cream/60">refleksi terselesaikan</p>
            </div>
            <div>
              <p className="font-display text-3xl leading-none">4,9/5</p>
              <p className="mt-2 text-[0.72rem] text-cream/60">penilaian pengguna</p>
            </div>
          </div>
          <div className="mt-8 flex items-start gap-2.5 rounded-2xl border border-cream/15 bg-cream/5 p-4">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-apricot" />
            <p className="text-[0.72rem] leading-relaxed text-cream/70">
              Jawaban tes disimpan terenkripsi. Kamu juga bisa mengerjakan tes secara
              anonim tanpa akun.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
