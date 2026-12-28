"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  Lock,
  ShieldCheck,
  X,
} from "lucide-react";
import { Logo } from "@/components/logo";
import type { ScaleOption } from "@/lib/types";
import { cn } from "@/lib/utils";

export type RunnerTest = {
  slug: string;
  title: string;
  category: string;
  durationMin: number;
  questions: Array<{ id: string; text: string }>;
  options: ScaleOption[];
};

function formatElapsed(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${minutes}:${`${rest}`.padStart(2, "0")}`;
}

export function TestRunner({
  test,
  isLoggedIn,
}: {
  test: RunnerTest;
  isLoggedIn: boolean;
}) {
  const router = useRouter();
  const total = test.questions.length;
  const draftKey = `pd-draft:${test.slug}`;
  const submitLock = useRef(false);

  const [hydrated, setHydrated] = useState(false);
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [anonymous, setAnonymous] = useState(false);
  const [hasDraft, setHasDraft] = useState(false);
  const [index, setIndex] = useState(0);
  const [showExit, setShowExit] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(draftKey);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          answers?: Record<string, number>;
          anonymous?: boolean;
        };
        if (parsed.answers && Object.keys(parsed.answers).length > 0) {
          setAnswers(parsed.answers);
          setAnonymous(Boolean(parsed.anonymous));
          setHasDraft(true);
        }
      }
    } catch {
      // draft tidak terbaca — mulai dari awal
    }
    setHydrated(true);
  }, [draftKey]);

  useEffect(() => {
    if (!started || !hydrated) return;
    try {
      sessionStorage.setItem(draftKey, JSON.stringify({ answers, anonymous }));
    } catch {
      // penyimpanan perangkat penuh — abaikan
    }
  }, [answers, anonymous, started, hydrated, draftKey]);

  useEffect(() => {
    if (!started || submitting) return;
    const timer = window.setInterval(() => setElapsed((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [started, submitting]);

  const current = test.questions[index];
  const selected = current ? answers[current.id] : undefined;
  const answeredCount = useMemo(
    () => test.questions.filter((question) => answers[question.id] !== undefined).length,
    [answers, test.questions],
  );
  const progress = started ? Math.round((answeredCount / total) * 100) : 0;

  const choose = useCallback(
    (value: number) => {
      if (!current) return;
      setAnswers((previous) => ({ ...previous, [current.id]: value }));
      setError(null);
    },
    [current],
  );

  const submit = useCallback(async () => {
    if (submitLock.current) return;
    const missingIndex = test.questions.findIndex(
      (question) => answers[question.id] === undefined,
    );
    if (missingIndex !== -1) {
      setIndex(missingIndex);
      setError("Masih ada pertanyaan yang belum dijawab.");
      return;
    }

    submitLock.current = true;
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/assessments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          testSlug: test.slug,
          answers,
          anonymous,
        }),
      });
      const data = (await response.json()) as { id?: string; error?: string };
      if (!response.ok || !data.id) {
        throw new Error(data.error ?? "Hasilmu belum bisa disimpan. Coba lagi.");
      }
      try {
        sessionStorage.removeItem(draftKey);
      } catch {
        // abaikan
      }
      router.push(`/hasil/${data.id}`);
    } catch (caught) {
      submitLock.current = false;
      setSubmitting(false);
      setError(
        caught instanceof Error
          ? caught.message
          : "Terjadi kendala saat menyusun hasil. Coba lagi.",
      );
    }
  }, [answers, anonymous, draftKey, router, test.questions, test.slug]);

  const goNext = useCallback(() => {
    if (selected === undefined) {
      setError("Pilih satu jawaban untuk melanjutkan.");
      return;
    }
    setError(null);
    if (index < total - 1) {
      setIndex((value) => value + 1);
      return;
    }
    void submit();
  }, [index, selected, submit, total]);

  const goBack = useCallback(() => {
    setError(null);
    setIndex((value) => Math.max(0, value - 1));
  }, []);

  useEffect(() => {
    if (!started || showExit || submitting) return;

    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;

      const numeric = Number(event.key);
      if (numeric >= 1 && numeric <= test.options.length) {
        event.preventDefault();
        choose(test.options[numeric - 1].value);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goBack();
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [started, showExit, submitting, test.options, choose, goBack, goNext]);

  function begin(resume: boolean) {
    setError(null);
    if (resume) {
      const nextIndex = test.questions.findIndex(
        (question) => answers[question.id] === undefined,
      );
      setIndex(nextIndex === -1 ? total - 1 : nextIndex);
    } else {
      setAnswers({});
      setAnonymous(false);
      setIndex(0);
      try {
        sessionStorage.removeItem(draftKey);
      } catch {
        // abaikan
      }
    }
    setHasDraft(false);
    setElapsed(0);
    setStarted(true);
  }

  function requestExit() {
    if (started && answeredCount > 0) {
      setShowExit(true);
      return;
    }
    router.push(`/tes/${test.slug}`);
  }

  return (
    <div className="fixed inset-0 z-[70] flex flex-col bg-cream">
      <header className="shrink-0 border-b border-line bg-cream/95">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <button
            type="button"
            onClick={requestExit}
            aria-label="Keluar dari tes"
            className="rounded-lg"
          >
            <Logo />
          </button>
          <div className="flex items-center gap-4">
            <span className="hidden text-[0.76rem] font-medium text-muted sm:block">
              {started
                ? `Pertanyaan ${index + 1} dari ${total}`
                : `${total} pertanyaan · ± ${test.durationMin} menit`}
            </span>
            {started && (
              <span className="font-mono text-[0.72rem] text-muted tabular-nums">
                {formatElapsed(elapsed)}
              </span>
            )}
            <button
              type="button"
              onClick={requestExit}
              className="flex h-9 items-center gap-1.5 rounded-full border border-line bg-paper px-3 text-[0.75rem] font-semibold text-ink transition-colors hover:border-line-strong"
            >
              <X className="h-3.5 w-3.5" />
              Keluar
            </button>
          </div>
        </div>
        <div className="h-1 w-full bg-mist">
          <div
            className="h-full rounded-r-full bg-forest transition-[width] duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      <div className="flex-1 overflow-y-auto overscroll-contain">
        <div className="container-x flex min-h-full items-center justify-center py-10 sm:py-14">
          {!started ? (
            <div className="w-full max-w-2xl animate-fade-up">
              <p className="eyebrow">{test.category}</p>
              <h1 className="mt-4 text-[2.3rem] leading-[1.04] sm:text-[3rem]">
                Ambil napas dulu,
                <br />
                lalu jawab dengan jujur.
              </h1>
              <p className="mt-5 max-w-lg text-[0.95rem] leading-relaxed text-muted">
                {test.title} berisi {total} pertanyaan dan biasanya selesai dalam{" "}
                {test.durationMin} menit. Tidak ada jawaban benar atau salah — pilih
                respons yang paling menggambarkan dirimu belakangan ini.
              </p>

              <ul className="mt-7 space-y-2.5 text-[0.84rem] text-muted">
                {[
                  "Jawab spontan, jangan terlalu lama memikirkan satu soal.",
                  "Kamu bisa kembali ke pertanyaan sebelumnya kapan saja.",
                  "Jawaban tersimpan otomatis di perangkat ini sampai tes dikirim.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-sage text-forest">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <label className="mt-8 flex cursor-pointer items-start gap-3.5 rounded-2xl border border-line bg-paper/80 p-4.5 transition-colors hover:border-line-strong">
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(event) => setAnonymous(event.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#16594a]"
                />
                <span>
                  <span className="block text-[0.86rem] font-semibold text-ink">
                    Sembunyikan namaku di hasil
                  </span>
                  <span className="mt-1 block text-[0.78rem] leading-relaxed text-muted">
                    Hasil akan menampilkan “Sahabat Anonim”. Cocok jika kamu ingin
                    membagikan hasil tanpa identitas.
                  </span>
                </span>
              </label>

              {hasDraft && (
                <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-sage-deep/50 bg-sage/50 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[0.8rem] leading-relaxed text-forest-deep">
                    Kamu punya jawaban tersimpan ({Object.keys(answers).length} dari{" "}
                    {total} pertanyaan).
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => begin(true)}
                      className="btn btn-primary px-4 py-2 text-[0.76rem]"
                    >
                      Lanjutkan
                    </button>
                    <button
                      type="button"
                      onClick={() => begin(false)}
                      className="btn btn-secondary px-4 py-2 text-[0.76rem]"
                    >
                      Mulai ulang
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => begin(false)}
                  className="btn btn-primary px-6 py-3.5"
                >
                  {hasDraft ? "Mulai dari awal" : "Mulai tes"}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  href={`/tes/${test.slug}`}
                  className="btn btn-secondary px-6 py-3.5"
                >
                  Nanti saja
                </Link>
              </div>

              <p className="mt-6 flex items-center gap-2 text-[0.72rem] leading-relaxed text-muted">
                <Lock className="h-3.5 w-3.5 shrink-0 text-forest" />
                Jawaban disimpan terenkripsi setelah tes dikirim.
                {!isLoggedIn && " Masuk ke akun untuk menyimpan hasil ke riwayatmu."}
              </p>
            </div>
          ) : submitting ? (
            <div className="flex w-full max-w-md flex-col items-center py-20 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-sage text-forest">
                <Loader2 className="h-7 w-7 animate-spin" />
              </span>
              <h2 className="mt-6 font-display text-3xl">Menyusun hasilmu…</h2>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                Sebentar ya. Kami menghitung skor dan merangkai insight yang relevan
                untukmu.
              </p>
            </div>
          ) : (
            <div key={current.id} className="w-full max-w-2xl animate-fade-in">
              <p className="text-[0.68rem] font-bold tracking-[0.14em] text-forest uppercase">
                Pertanyaan {index + 1} dari {total}
              </p>
              <h2 className="mt-4 text-[1.65rem] leading-snug sm:text-[2.05rem]">
                {current.text}
              </h2>

              <div
                role="radiogroup"
                aria-label={`Pertanyaan ${index + 1}`}
                className="mt-7 space-y-2.5"
              >
                {test.options.map((option, optionIndex) => {
                  const isSelected = selected === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => choose(option.value)}
                      className={cn(
                        "flex w-full items-center gap-4 rounded-2xl border px-4 py-4 text-left transition-all duration-200 sm:px-5",
                        isSelected
                          ? "border-forest bg-paper shadow-[0_1px_2px_rgba(23,35,30,0.04),0_10px_24px_-14px_rgba(23,35,30,0.35)] ring-1 ring-forest"
                          : "border-line bg-paper/60 hover:-translate-y-0.5 hover:border-line-strong hover:bg-paper",
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[0.7rem] font-bold transition-colors",
                          isSelected
                            ? "bg-forest text-paper"
                            : "bg-mist text-muted",
                        )}
                      >
                        {optionIndex + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[0.92rem] font-semibold text-ink">
                          {option.label}
                        </span>
                        {option.hint && (
                          <span className="mt-0.5 block text-[0.7rem] text-muted">
                            {option.hint}
                          </span>
                        )}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                          isSelected
                            ? "border-forest bg-forest text-paper"
                            : "border-line-strong",
                        )}
                      >
                        {isSelected && <Check className="h-3 w-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-clay/20 bg-clay-soft/60 px-4 py-3 text-[0.8rem] font-medium text-clay"
                >
                  {error}
                </p>
              )}

              <p className="mt-6 hidden items-center gap-2 text-[0.7rem] text-muted sm:flex">
                <ShieldCheck className="h-3.5 w-3.5 text-forest" />
                Gunakan tombol angka 1–{test.options.length} untuk memilih dengan cepat.
              </p>
            </div>
          )}
        </div>
      </div>

      {started && !submitting && (
        <footer className="shrink-0 border-t border-line bg-paper/80 backdrop-blur">
          <div className="container-x flex items-center justify-between gap-3 py-3.5">
            <p className="hidden items-center gap-1.5 text-[0.72rem] text-muted sm:flex">
              <Lock className="h-3.5 w-3.5 text-forest" />
              Jawaban tersimpan otomatis di perangkat ini
            </p>
            <div className="flex w-full gap-2 sm:w-auto">
              <button
                type="button"
                onClick={goBack}
                disabled={index === 0}
                className="btn btn-secondary flex-1 px-5 py-3 sm:flex-none"
              >
                <ArrowLeft className="h-4 w-4" />
                Sebelumnya
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={selected === undefined}
                className="btn btn-primary flex-1 px-5 py-3 sm:flex-none"
              >
                {index === total - 1 ? "Lihat hasil" : "Selanjutnya"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </footer>
      )}

      {showExit && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/40 p-5 backdrop-blur-sm">
          <div className="w-full max-w-sm animate-fade-up rounded-3xl border border-line bg-paper p-6 shadow-lift">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-apricot-soft text-[#8a4e22]">
              <ArrowLeft className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-2xl">Keluar dari tes?</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Jawabanmu sudah tersimpan di perangkat ini, jadi kamu bisa melanjutkannya
              nanti selama masih di browser yang sama.
            </p>
            <div className="mt-6 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setShowExit(false)}
                className="btn btn-primary w-full"
              >
                Lanjutkan tes
              </button>
              <button
                type="button"
                onClick={() => router.push(`/tes/${test.slug}`)}
                className="btn btn-secondary w-full"
              >
                Keluar sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
