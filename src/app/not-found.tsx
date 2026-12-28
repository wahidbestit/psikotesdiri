import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <Link href="/" aria-label="Psikotes Diri — beranda">
        <Logo />
      </Link>
      <span className="mt-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-sage/60 text-forest">
        <Compass className="h-6 w-6" />
      </span>
      <p className="mt-5 text-[0.68rem] font-bold tracking-[0.16em] text-forest uppercase">
        404 · Halaman tidak ditemukan
      </p>
      <h1 className="mt-3 max-w-lg text-[2.2rem] leading-[1.08] sm:text-[2.8rem]">
        Sepertinya kamu mengambil jalan yang belum ada.
      </h1>
      <p className="mt-3 max-w-md text-[0.9rem] leading-relaxed text-muted">
        Tautan mungkin sudah berubah atau salah ketik. Mari kembali ke tempat yang lebih
        tenang.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-2.5">
        <Link href="/" className="btn btn-primary">
          <ArrowLeft className="h-4 w-4" />
          Kembali ke beranda
        </Link>
        <Link href="/tes" className="btn btn-secondary">
          Lihat tes psikotes
        </Link>
      </div>
    </div>
  );
}
