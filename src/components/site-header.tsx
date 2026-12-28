"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { SITE } from "@/content/site";
import { cn, initials } from "@/lib/utils";

type HeaderUser = { name: string; email: string } | null;

export function SiteHeader({ user }: { user: HeaderUser }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  async function handleLogout() {
    setLoggingOut(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-cream/85 backdrop-blur-xl">
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Link href="/" aria-label="Psikotes Diri — beranda" className="shrink-0">
          <Logo />
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-0.5 rounded-full border border-line bg-paper/70 p-1 md:flex"
        >
          {SITE.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-4 py-2 text-[0.82rem] font-semibold transition-colors",
                isActive(item.href)
                  ? "bg-paper text-forest shadow-[0_1px_2px_rgba(23,35,30,0.08)]"
                  : "text-muted hover:text-ink",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          {user ? (
            <>
              <Link
                href="/dashboard"
                className="group flex items-center gap-2 rounded-full border border-line bg-paper py-1.5 pr-3.5 pl-1.5 text-[0.82rem] font-semibold text-ink transition-colors hover:border-forest"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-forest text-[0.68rem] font-bold text-paper">
                  {initials(user.name)}
                </span>
                <span className="max-w-[7.5rem] truncate">{user.name.split(" ")[0]}</span>
                <LayoutDashboard className="h-3.5 w-3.5 text-muted transition-colors group-hover:text-forest" />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                aria-label="Keluar dari akun"
                title="Keluar"
                className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-mist hover:text-ink disabled:opacity-50"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                href="/masuk"
                className="rounded-full px-3.5 py-2 text-[0.82rem] font-semibold text-ink transition-colors hover:bg-mist"
              >
                Masuk
              </Link>
              <Link href="/tes" className="btn btn-primary text-[0.82rem]">
                Mulai tes gratis
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-paper text-ink md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="animate-fade-in fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto border-t border-line bg-paper px-5 pt-6 pb-10 md:hidden"
        >
          <nav aria-label="Navigasi mobile" className="flex flex-col">
            {SITE.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center justify-between border-b border-line/70 py-4 font-display text-2xl",
                  isActive(item.href) ? "text-forest" : "text-ink",
                )}
              >
                {item.label}
                <ArrowUpRight className="h-5 w-5 text-muted" />
              </Link>
            ))}
          </nav>

          <div className="mt-8 flex flex-col gap-3">
            {user ? (
              <>
                <Link href="/dashboard" className="btn btn-primary w-full">
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard {user.name.split(" ")[0]}
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="btn btn-secondary w-full"
                >
                  <LogOut className="h-4 w-4" />
                  Keluar
                </button>
              </>
            ) : (
              <>
                <Link href="/daftar" className="btn btn-primary w-full">
                  Buat akun gratis
                </Link>
                <Link href="/masuk" className="btn btn-secondary w-full">
                  Sudah punya akun? Masuk
                </Link>
              </>
            )}
            <Link href="/tes" className="py-2 text-center text-sm font-semibold text-forest">
              Lihat semua tes psikotes
            </Link>
          </div>

          <p className="mt-8 rounded-2xl bg-mist/70 p-4 text-xs leading-relaxed text-muted">
            <span className="font-semibold text-ink">{SITE.crisis.label}</span>{" "}
            {SITE.crisis.text}
          </p>
        </div>
      )}
    </header>
  );
}
