"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";

type Mode = "login" | "register";

export function AuthForm({
  mode,
  next,
  claimResultId,
}: {
  mode: Mode;
  next: string;
  claimResultId?: string;
}) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const isRegister = mode === "register";

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);

    try {
      const response = await fetch(isRegister ? "/api/auth/register" : "/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: isRegister ? name : undefined,
          email,
          password,
          claimResultId,
        }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok || data.error) {
        throw new Error(data.error ?? "Terjadi kendala. Coba lagi.");
      }
      router.push(next);
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Terjadi kendala. Coba lagi.");
      setPending(false);
    }
  }

  return (
    <div>
      <div className="flex flex-col gap-1">
        <p className="eyebrow">{isRegister ? "Mulai perjalanan" : "Selamat datang kembali"}</p>
        <h1 className="mt-2 text-[2.2rem] leading-[1.05] sm:text-[2.6rem]">
          {isRegister ? "Buat akun gratis." : "Masuk ke akunmu."}
        </h1>
        <p className="mt-3 text-[0.88rem] leading-relaxed text-muted">
          {isRegister
            ? "Simpan riwayat tes, pantau perubahan, dan akses sesi konseling dalam satu tempat."
            : "Lanjutkan dari tempat kamu berhenti. Hasil tes dan jadwal sesi tetap tersimpan."}
        </p>
      </div>

      {claimResultId && (
        <p className="mt-5 rounded-2xl border border-sage-deep bg-sage/40 px-4 py-3 text-[0.78rem] leading-relaxed text-forest">
          Hasil tes yang baru kamu kerjakan akan otomatis tersimpan ke akun ini.
        </p>
      )}

      <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
        {isRegister && (
          <div>
            <label htmlFor="name" className="field-label">
              Nama panggilan
            </label>
            <input
              id="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              placeholder="Nama yang kamu pakai"
              className="field"
              required
              minLength={2}
              maxLength={60}
            />
          </div>
        )}

        <div>
          <label htmlFor="email" className="field-label">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            placeholder="nama@email.com"
            className="field"
            required
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="field-label">
              Kata sandi
            </label>
            {!isRegister && (
              <span
                className="mb-1.5 text-[0.7rem] font-semibold text-muted"
                title="Pemulihan kata sandi belum tersedia pada mode demo."
              >
                Lupa kata sandi?
              </span>
            )}
          </div>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete={isRegister ? "new-password" : "current-password"}
              placeholder={isRegister ? "Minimal 8 karakter" : "Kata sandi kamu"}
              className="field pr-12"
              required
              minLength={isRegister ? 8 : undefined}
              maxLength={100}
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
              className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted transition-colors hover:text-ink"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-xl border border-clay/20 bg-clay-soft/60 px-3 py-2.5 text-[0.76rem] font-medium text-clay"
          >
            {error}
          </p>
        )}

        <button type="submit" disabled={pending} className="btn btn-primary w-full py-3.5">
          {pending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              {isRegister ? "Membuat akun…" : "Masuk…"}
            </>
          ) : isRegister ? (
            "Buat akun"
          ) : (
            "Masuk"
          )}
        </button>
      </form>

      <div className="mt-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-line" />
        <span className="text-[0.66rem] font-semibold tracking-wider text-muted uppercase">
          atau
        </span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <button
        type="button"
        disabled
        title="Login Google belum tersedia pada versi demo."
        className="btn btn-secondary mt-4 w-full cursor-not-allowed py-3 opacity-70"
      >
        Lanjut dengan Google
        <span className="rounded-full bg-mist px-2 py-0.5 text-[0.6rem] font-bold tracking-wide text-muted uppercase">
          Segera
        </span>
      </button>
      <p className="mt-2 text-center text-[0.66rem] leading-relaxed text-muted">
        Versi demo ini memakai email dan kata sandi. Login Google disiapkan untuk rilis
        berikutnya.
      </p>

      <p className="mt-6 text-center text-[0.82rem] text-muted">
        {isRegister ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
        <Link
          href={
            isRegister
              ? `/masuk?${new URLSearchParams({
                  ...(next !== "/dashboard" ? { next } : {}),
                  ...(claimResultId ? { klaim: claimResultId } : {}),
                }).toString()}`
              : `/daftar?${new URLSearchParams({
                  ...(next !== "/dashboard" ? { next } : {}),
                  ...(claimResultId ? { klaim: claimResultId } : {}),
                }).toString()}`
          }
          className="font-semibold text-forest underline underline-offset-2"
        >
          {isRegister ? "Masuk di sini" : "Daftar gratis"}
        </Link>
      </p>
    </div>
  );
}
