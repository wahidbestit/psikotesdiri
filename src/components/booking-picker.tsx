"use client";

import { useMemo, useState } from "react";
import { ArrowRight, CalendarDays, Clock, Lock, Video } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  TIME_SLOTS,
  isSlotAvailable,
  upcomingDays,
} from "@/lib/schedule";
import { cn, formatRupiah, formatSessionDate } from "@/lib/utils";

export function BookingPicker({
  professionalSlug,
  price,
  booked,
}: {
  professionalSlug: string;
  price: number;
  booked: Record<string, string[]>;
}) {
  const router = useRouter();
  const days = useMemo(() => upcomingDays(14), []);
  const defaultDay = days.find((day) => !day.disabled)?.date ?? "";
  const [date, setDate] = useState(defaultDay);
  const [time, setTime] = useState<string | null>(null);

  const slots = TIME_SLOTS.map((slot) => {
    const taken = booked[date]?.includes(slot) ?? false;
    const open = isSlotAvailable(professionalSlug, date, slot) && !taken;
    return { slot, open };
  });

  function chooseDate(nextDate: string) {
    setDate(nextDate);
    setTime(null);
  }

  const ready = Boolean(date && time);

  return (
    <div className="card overflow-hidden">
      <div className="border-b border-line bg-cream/60 px-5 py-4">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-2 text-sm font-semibold text-ink">
            <CalendarDays className="h-4 w-4 text-forest" />
            Pilih jadwal sesi
          </p>
          <span className="chip">50 menit</span>
        </div>
        <p className="mt-1 text-[0.7rem] text-muted">Waktu Indonesia Barat (WIB)</p>
      </div>

      <div className="p-5">
        <p className="text-[0.68rem] font-bold tracking-[0.12em] text-muted uppercase">
          Tanggal
        </p>
        <div className="no-scrollbar -mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1">
          {days.map((day) => (
            <button
              key={day.date}
              type="button"
              disabled={day.disabled}
              onClick={() => chooseDate(day.date)}
              aria-pressed={date === day.date}
              className={cn(
                "flex w-[3.4rem] shrink-0 flex-col items-center rounded-xl border px-1 py-2.5 transition-colors",
                day.disabled
                  ? "cursor-not-allowed border-line/60 bg-mist/40 text-muted/40"
                  : date === day.date
                    ? "border-forest bg-forest text-paper"
                    : "border-line bg-paper text-ink hover:border-line-strong",
              )}
            >
              <span className="text-[0.6rem] font-semibold uppercase opacity-75">
                {day.disabled ? "Tutup" : day.weekday}
              </span>
              <span className="mt-0.5 font-display text-lg leading-none">{day.day}</span>
              <span className="mt-1 text-[0.58rem] opacity-75">{day.month}</span>
            </button>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <p className="text-[0.68rem] font-bold tracking-[0.12em] text-muted uppercase">
            Jam tersedia
          </p>
          <div className="flex items-center gap-3 text-[0.62rem] text-muted">
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-forest" /> Tersedia
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-line-strong" /> Terisi
            </span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {slots.map(({ slot, open }) => (
            <button
              key={slot}
              type="button"
              disabled={!open}
              onClick={() => setTime(slot)}
              aria-pressed={time === slot}
              className={cn(
                "rounded-xl border px-2 py-2.5 text-[0.8rem] font-semibold transition-colors",
                !open
                  ? "cursor-not-allowed border-line/60 bg-mist/40 text-muted/40 line-through"
                  : time === slot
                    ? "border-forest bg-forest text-paper"
                    : "border-line bg-paper text-ink hover:border-forest/50",
              )}
              title={open ? `Pilih ${slot} WIB` : "Jadwal sudah terisi"}
            >
              {slot}
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-line bg-cream/60 p-4">
          {ready ? (
            <div className="space-y-1.5">
              <p className="flex items-center gap-2 text-[0.8rem] font-semibold text-ink">
                <Clock className="h-3.5 w-3.5 text-forest" />
                {formatSessionDate(date)} · {time} WIB
              </p>
              <p className="flex items-center gap-2 text-[0.8rem] font-semibold text-ink">
                <Video className="h-3.5 w-3.5 text-forest" />
                Sesi video 50 menit
              </p>
            </div>
          ) : (
            <p className="text-[0.78rem] leading-relaxed text-muted">
              Pilih tanggal dan jam terlebih dahulu. Kamu bisa mengubahnya sebelum
              menyelesaikan pembayaran.
            </p>
          )}

          <button
            type="button"
            disabled={!ready}
            onClick={() =>
              router.push(
                `/checkout?type=session&pro=${professionalSlug}&date=${date}&time=${time}`,
              )
            }
            className="btn btn-primary mt-4 w-full py-3"
          >
            Lanjutkan ke pembayaran
            <span className="ml-auto text-[0.78rem] font-bold">
              {formatRupiah(price)}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 flex items-start gap-1.5 text-[0.65rem] leading-relaxed text-muted">
          <Lock className="mt-0.5 h-3 w-3 shrink-0" />
          Pembayaran disimulasikan pada versi demo ini. Kamu akan diminta masuk ke akun
          sebelum melanjutkan.
        </p>
      </div>
    </div>
  );
}
