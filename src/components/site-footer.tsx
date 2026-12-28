import Link from "next/link";
import { HeartHandshake, Lock, Mail } from "lucide-react";
import { Logo } from "@/components/logo";
import { SITE } from "@/content/site";

const GROUPS = [
  {
    title: "Jelajahi",
    links: [
      { href: "/tes", label: "Tes psikotes" },
      { href: "/konseling", label: "Konseling online" },
      { href: "/artikel", label: "Artikel" },
      { href: "/komunitas", label: "Komunitas" },
    ],
  },
  {
    title: "Akun",
    links: [
      { href: "/masuk", label: "Masuk" },
      { href: "/daftar", label: "Daftar gratis" },
      { href: "/dashboard", label: "Dashboard" },
    ],
  },
  {
    title: "Tentang",
    links: [
      { href: "/tentang", label: "Metodologi" },
      { href: "/tentang#privasi", label: "Privasi & data" },
      { href: "/tentang#faq", label: "Pertanyaan umum" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-forest-deep text-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 h-80 w-80 rounded-full border border-paper/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -bottom-40 h-96 w-96 rounded-full bg-forest/50 blur-3xl"
      />
      <div className="container-x relative py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Link href="/" aria-label="Psikotes Diri — beranda">
              <Logo inverted />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-sage/80">
              {SITE.description}
            </p>
            <p className="mt-6 flex items-start gap-2.5 text-xs leading-relaxed text-sage/70">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-apricot" />
              Jawaban tes disimpan terenkripsi. Kamu bisa mengikuti tes tanpa akun
              dan memilih tampil anonim.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {GROUPS.map((group) => (
              <div key={group.title}>
                <p className="text-[0.68rem] font-bold tracking-[0.16em] text-sage/60 uppercase">
                  {group.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-sage/85 transition-colors hover:text-paper"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 rounded-3xl border border-paper/12 bg-paper/[0.05] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-apricot/15 text-apricot">
              <HeartHandshake className="h-4.5 w-4.5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-paper">{SITE.crisis.label}</p>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-sage/75">
                {SITE.crisis.text}
              </p>
            </div>
          </div>
          <a
            href="mailto:halo@psikotesdiri.id"
            className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-sage/85 transition-colors hover:text-paper"
          >
            <Mail className="h-3.5 w-3.5" />
            halo@psikotesdiri.id
          </a>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-paper/10 pt-6 text-[0.72rem] leading-relaxed text-sage/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Psikotes Diri. Dibuat dengan hati di Indonesia.</p>
          <p className="max-w-md sm:text-right">
            Asesmen di platform ini bersifat edukatif dan bukan pengganti diagnosis
            atau layanan medis profesional.
          </p>
        </div>
      </div>
    </footer>
  );
}
