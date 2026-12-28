"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  CreditCard,
  Info,
  Landmark,
  Loader2,
  Lock,
  QrCode,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { PAYMENT_METHODS } from "@/content/site";
import type { CheckoutItem } from "@/lib/checkout-types";
import { cn, formatRupiah } from "@/lib/utils";

const METHOD_ICONS = {
  qris: QrCode,
  ewallet: Wallet,
  bank: Landmark,
  card: CreditCard,
} as const;

const WALLETS = ["GoPay", "OVO", "DANA", "ShopeePay"];
const BANKS = ["BCA", "Mandiri", "BNI", "BRI", "CIMB Niaga"];

type SuccessData = { redirect: string; ref: string };

export function CheckoutClient({
  item,
  user,
  backHref,
  loginHref,
  signedIn,
}: {
  item: CheckoutItem;
  user: { name: string; email: string } | null;
  backHref: string;
  loginHref: string;
  signedIn: boolean;
}) {
  const router = useRouter();
  const [method, setMethod] = useState<string>("qris");
  const [wallet, setWallet] = useState(WALLETS[0]);
  const [bank, setBank] = useState(BANKS[0]);
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState<SuccessData | null>(null);

  useEffect(() => {
    if (!success) return;
    const timer = window.setTimeout(() => router.push(success.redirect), 3200);
    return () => window.clearTimeout(timer);
  }, [success, router]);

  function selectMethod(next: string) {
    setMethod(next);
    setError(null);
  }

  function validate(): string | null {
    if (method !== "card") return null;
    if (cardNumber.replace(/\s/g, "").length !== 16) {
      return "Nomor kartu demo perlu 16 digit.";
    }
    if (cardName.trim().length < 3) return "Isi nama pemegang kartu.";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry)) {
      return "Masa berlaku kartu formatnya MM/YY.";
    }
    if (cardCvv.length < 3) return "CVV perlu 3 digit.";
    return null;
  }

  async function pay() {
    const issue = validate();
    if (issue) {
      setError(issue);
      return;
    }
    setProcessing(true);
    setError(null);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: item.kind,
          method,
          reportId: item.reportId,
          professionalSlug: item.proSlug,
          date: item.date,
          time: item.time,
        }),
      });
      const data = (await response.json()) as {
        error?: string;
        redirect?: string;
        purchase?: { ref: string };
        booking?: { ref: string };
      };

      if (response.status === 401) {
        router.push(loginHref);
        return;
      }
      if (!response.ok || !data.redirect) {
        throw new Error(data.error ?? "Pembayaran belum berhasil. Coba lagi.");
      }
      setSuccess({
        redirect: data.redirect,
        ref: data.purchase?.ref ?? data.booking?.ref ?? "—",
      });
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Terjadi kendala saat memproses pembayaran.",
      );
      setProcessing(false);
    }
  }

  if (success) {
    return (
      <div className="container-x flex min-h-[70vh] items-center justify-center py-14">
        <div className="card w-full max-w-lg p-7 text-center sm:p-9">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-sage text-forest">
            <CheckCircle2 className="h-8 w-8" />
          </span>
          <p className="mt-6 text-[0.66rem] font-bold tracking-[0.14em] text-forest uppercase">
            Pembayaran berhasil · demo
          </p>
          <h1 className="mt-2 font-display text-3xl">Terima kasih.</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {item.kind === "session"
              ? "Sesi konselingmu sudah terjadwal. Detail dan tautan sesi bisa dilihat di dashboard."
              : "Laporan lengkapmu sudah terbuka. Semoga insight-nya membantu langkah berikutnya."}
          </p>

          <div className="mt-6 space-y-2 rounded-2xl bg-cream/70 p-4 text-left text-[0.8rem]">
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted">Nomor pesanan</span>
              <span className="font-mono font-semibold text-ink">{success.ref}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted">Item</span>
              <span className="max-w-[60%] text-right font-semibold text-ink">
                {item.title}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted">Total</span>
              <span className="font-semibold text-ink">{formatRupiah(item.amount)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => router.push(success.redirect)}
            className="btn btn-primary mt-6 w-full py-3"
          >
            Lanjutkan
            <Check className="h-4 w-4" />
          </button>
          <p className="mt-3 text-[0.68rem] text-muted">
            Kamu akan diarahkan otomatis dalam beberapa detik.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-x py-9 sm:py-12">
      <Link
        href={backHref}
        className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Kembali
      </Link>

      <div className="mt-6 max-w-2xl">
        <p className="eyebrow">Checkout</p>
        <h1 className="mt-3 text-[2.3rem] leading-[1.05] sm:text-[3rem]">Satu langkah lagi.</h1>
        <p className="mt-3 text-[0.92rem] leading-relaxed text-muted">
          {item.kind === "session"
            ? "Selesaikan pembayaran untuk mengunci jadwal sesimu."
            : "Buka analisis lengkap dan simpan aksesnya melalui tautan hasilmu."}
        </p>
      </div>

      <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-apricot/40 bg-apricot-soft/50 px-4 py-3 text-[0.75rem] leading-relaxed text-[#6b4a31]">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        Mode demo: pembayaran disimulasikan. Jangan memasukkan data kartu atau akun
        yang sebenarnya.
      </div>

      <div className="mt-7 grid gap-5 lg:grid-cols-[1.12fr_0.88fr] lg:items-start lg:gap-8">
        <div className="space-y-5">
          <div className="card p-5 sm:p-6">
            <p className="text-[0.66rem] font-bold tracking-[0.12em] text-muted uppercase">
              Pembeli
            </p>
            {signedIn && user ? (
              <div className="mt-3 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-[0.72rem] font-bold text-paper">
                  {user.name
                    .split(" ")
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join("")}
                </span>
                <div>
                  <p className="text-[0.86rem] font-semibold text-ink">{user.name}</p>
                  <p className="text-[0.72rem] text-muted">{user.email}</p>
                </div>
              </div>
            ) : (
              <div className="mt-3">
                <p className="text-[0.84rem] leading-relaxed text-muted">
                  Membeli sebagai tamu.{" "}
                  <Link href={loginHref} className="font-semibold text-forest underline underline-offset-2">
                    Masuk ke akun
                  </Link>{" "}
                  agar laporan tersimpan di riwayatmu.
                </p>
              </div>
            )}
          </div>

          <div className="card p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forest text-[0.68rem] font-bold text-paper">
                1
              </span>
              <h2 className="font-display text-lg">Metode pembayaran</h2>
            </div>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {PAYMENT_METHODS.map((option) => {
                const Icon = METHOD_ICONS[option.id];
                const selected = method === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => selectMethod(option.id)}
                    aria-pressed={selected}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors",
                      selected
                        ? "border-forest bg-sage/25 ring-1 ring-forest"
                        : "border-line bg-paper hover:border-line-strong",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                        selected ? "bg-forest text-paper" : "bg-mist text-muted",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.82rem] font-semibold text-ink">
                        {option.label}
                      </span>
                      <span className="block truncate text-[0.66rem] text-muted">
                        {option.hint}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border",
                        selected
                          ? "border-forest bg-forest text-paper"
                          : "border-line-strong",
                      )}
                    >
                      {selected && <Check className="h-2.5 w-2.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="card p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forest text-[0.68rem] font-bold text-paper">
                2
              </span>
              <h2 className="font-display text-lg">Detail pembayaran</h2>
            </div>

            <div className="mt-4">
              {method === "qris" && (
                <div className="flex flex-col items-center gap-4 rounded-2xl border border-line bg-cream/50 p-5 sm:flex-row sm:items-center">
                  <div className="rounded-xl bg-paper p-3 shadow-sm">
                    <div
                      className="grid h-28 w-28 grid-cols-[repeat(21,1fr)] gap-[1px]"
                      aria-hidden="true"
                    >
                      {Array.from({ length: 441 }).map((_, index) => {
                        const x = index % 21;
                        const y = Math.floor(index / 21);
                        const corner =
                          (x < 6 && y < 6) || (x > 14 && y < 6) || (x < 6 && y > 14);
                        const filled = corner
                          ? x === 0 || y === 0 || x === 5 || y === 5 || (x > 1 && x < 4 && y > 1 && y < 4) || (x > 14 && x < 17 && y > 1 && y < 4) || (x > 1 && x < 4 && y > 14 && y < 17)
                          : (x * 7 + y * 13 + x * y) % 5 < 2;
                        return (
                          <span
                            key={index}
                            className={filled ? "bg-ink" : "bg-transparent"}
                          />
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <p className="text-[0.84rem] font-semibold text-ink">
                      Scan QRIS (demo)
                    </p>
                    <p className="mt-1 text-[0.76rem] leading-relaxed text-muted">
                      Pada versi produksi, kode QR ini akan dibuat oleh payment gateway
                      dan berlaku satu kali untuk nominal tagihanmu.
                    </p>
                  </div>
                </div>
              )}

              {method === "ewallet" && (
                <div>
                  <p className="text-[0.76rem] font-semibold text-ink">Pilih e-wallet</p>
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    {WALLETS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setWallet(option)}
                        className={cn(
                          "rounded-xl border px-3 py-2.5 text-[0.78rem] font-semibold transition-colors",
                          wallet === option
                            ? "border-forest bg-sage/30 text-forest"
                            : "border-line bg-paper text-muted hover:border-line-strong",
                        )}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 text-[0.72rem] leading-relaxed text-muted">
                    Kamu akan diarahkan ke aplikasi {wallet} untuk menyelesaikan
                    pembayaran pada versi produksi.
                  </p>
                </div>
              )}

              {method === "bank" && (
                <div>
                  <p className="text-[0.76rem] font-semibold text-ink">Pilih bank</p>
                  <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {BANKS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setBank(option)}
                        className={cn(
                          "rounded-xl border px-3 py-2.5 text-[0.78rem] font-semibold transition-colors",
                          bank === option
                            ? "border-forest bg-sage/30 text-forest"
                            : "border-line bg-paper text-muted hover:border-line-strong",
                        )}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  <div className="mt-4 rounded-xl border border-line bg-cream/60 p-4">
                    <p className="text-[0.66rem] font-bold tracking-[0.1em] text-muted uppercase">
                      Nomor virtual account (demo)
                    </p>
                    <p className="mt-1 font-mono text-lg tracking-wider text-ink">
                      8808 1234 5678 9012
                    </p>
                    <p className="mt-1 text-[0.7rem] text-muted">
                      Nomor ini hanya contoh dan tidak menerima transfer nyata.
                    </p>
                  </div>
                </div>
              )}

              {method === "card" && (
                <div className="space-y-4">
                  <div>
                    <label htmlFor="card-number" className="field-label">
                      Nomor kartu
                    </label>
                    <input
                      id="card-number"
                      value={cardNumber}
                      onChange={(event) =>
                        setCardNumber(
                          event.target.value
                            .replace(/\D/g, "")
                            .slice(0, 16)
                            .replace(/(.{4})/g, "$1 ")
                            .trim(),
                        )
                      }
                      inputMode="numeric"
                      autoComplete="off"
                      placeholder="0000 0000 0000 0000"
                      className="field font-mono"
                    />
                  </div>
                  <div>
                    <label htmlFor="card-name" className="field-label">
                      Nama pemegang kartu
                    </label>
                    <input
                      id="card-name"
                      value={cardName}
                      onChange={(event) => setCardName(event.target.value)}
                      autoComplete="off"
                      placeholder="Nama sesuai kartu"
                      className="field"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="card-expiry" className="field-label">
                        Masa berlaku
                      </label>
                      <input
                        id="card-expiry"
                        value={cardExpiry}
                        onChange={(event) => {
                          const digits = event.target.value.replace(/\D/g, "").slice(0, 4);
                          setCardExpiry(
                            digits.length > 2
                              ? `${digits.slice(0, 2)}/${digits.slice(2)}`
                              : digits,
                          );
                        }}
                        inputMode="numeric"
                        autoComplete="off"
                        placeholder="MM/YY"
                        className="field font-mono"
                      />
                    </div>
                    <div>
                      <label htmlFor="card-cvv" className="field-label">
                        CVV
                      </label>
                      <input
                        id="card-cvv"
                        value={cardCvv}
                        onChange={(event) =>
                          setCardCvv(event.target.value.replace(/\D/g, "").slice(0, 4))
                        }
                        inputMode="numeric"
                        autoComplete="off"
                        placeholder="123"
                        className="field font-mono"
                      />
                    </div>
                  </div>
                  <p className="flex items-start gap-1.5 text-[0.68rem] leading-relaxed text-muted">
                    <Lock className="mt-0.5 h-3 w-3 shrink-0" />
                    Data kartu tidak dikirim atau disimpan. Ini hanya simulasi tampilan.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="card p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
              <div>
                <p className="text-[0.84rem] font-semibold text-ink">
                  Privasi dan kebijakan
                </p>
                <p className="mt-1 text-[0.76rem] leading-relaxed text-muted">
                  Informasi pembayaran hanya dipakai untuk memproses pesanan. Data
                  jawaban tes tetap terenkripsi dan tidak dibagikan.{" "}
                  <Link href="/tentang#privasi" className="font-semibold text-forest">
                    Baca kebijakan data
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24">
          <div className="card overflow-hidden">
            <div className="border-b border-line bg-cream/60 px-5 py-4">
              <p className="text-[0.62rem] font-bold tracking-[0.12em] text-muted uppercase">
                Ringkasan pesanan
              </p>
            </div>
            <div className="p-5">
              <p className="font-display text-xl leading-snug">{item.title}</p>
              <p className="mt-1 text-[0.78rem] text-muted">{item.subtitle}</p>

              <dl className="mt-4 space-y-2.5 border-y border-line/80 py-4 text-[0.76rem]">
                {item.meta.map((row) => (
                  <div key={row.label} className="flex items-start justify-between gap-4">
                    <dt className="shrink-0 text-muted">{row.label}</dt>
                    <dd className="text-right font-semibold text-ink">{row.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 space-y-2 text-[0.8rem]">
                <div className="flex items-center justify-between">
                  <span className="text-muted">Subtotal</span>
                  <span className="font-medium text-ink">{formatRupiah(item.amount)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted">Biaya layanan</span>
                  <span className="font-medium text-forest">Gratis</span>
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-line pt-3">
                  <span className="font-semibold text-ink">Total</span>
                  <span className="font-display text-xl">{formatRupiah(item.amount)}</span>
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-clay/20 bg-clay-soft/60 px-3 py-2.5 text-[0.74rem] font-medium text-clay"
                >
                  {error}
                </p>
              )}

              <button
                type="button"
                onClick={pay}
                disabled={processing}
                className="btn btn-primary mt-5 w-full py-3.5"
              >
                {processing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Memproses pembayaran…
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" />
                    Bayar {formatRupiah(item.amount)}
                  </>
                )}
              </button>

              <p className="mt-3 text-center text-[0.66rem] leading-relaxed text-muted">
                Dengan melanjutkan, kamu menyetujui ketentuan layanan dan kebijakan
                privasi. Pembayaran ini adalah simulasi.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-[0.68rem] text-muted">
            <ShieldCheck className="h-3.5 w-3.5 text-forest" />
            Data transaksi diperlakukan secara privat
          </div>
        </aside>
      </div>
    </div>
  );
}
