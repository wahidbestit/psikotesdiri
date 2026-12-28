import { getProfessional } from "@/content/professionals";
import { PAYMENT_METHODS, SITE } from "@/content/site";
import { newId, orderRef } from "@/lib/crypto";
import { mutateDb } from "@/lib/db";
import { asString, fail, ok, readJson } from "@/lib/http";
import { isBookableDate, isSlotAvailable, isValidSlot } from "@/lib/schedule";
import { getCurrentUser } from "@/lib/session";
import { formatSessionDate } from "@/lib/utils";

type Body = {
  type?: "report" | "session";
  method?: string;
  reportId?: string;
  professionalSlug?: string;
  date?: string;
  time?: string;
};

function methodLabel(id: string): string | null {
  const method = PAYMENT_METHODS.find((item) => item.id === id);
  return method ? method.label : null;
}

export async function POST(request: Request) {
  const body = await readJson<Body>(request);
  if (!body) return fail("Data pembayaran tidak valid.");

  const method = asString(body.method);
  const label = methodLabel(method);
  if (!label) return fail("Metode pembayaran tidak dikenal.");

  const user = await getCurrentUser();

  if (body.type === "report") {
    const reportId = asString(body.reportId);
    if (!reportId) return fail("Laporan yang ingin dibuka tidak ditemukan.");

    const outcome = await mutateDb((db) => {
      const result = db.results.find((item) => item.id === reportId);
      if (!result) return { error: "Hasil tes tidak ditemukan.", status: 404 } as const;
      if (result.userId && result.userId !== user?.id) {
        return { error: "Hasil tes ini bukan milik akunmu.", status: 403 } as const;
      }
      if (result.unlocked) {
        return { redirect: `/hasil/${result.id}` } as const;
      }

      result.unlocked = true;
      const purchase = {
        id: newId(),
        ref: orderRef("PAY"),
        userId: user?.id ?? result.userId,
        kind: "report" as const,
        refId: result.id,
        label: `Laporan lengkap — ${result.testTitle}`,
        amount: SITE.reportPrice,
        method: label,
        status: "paid" as const,
        createdAt: new Date().toISOString(),
      };
      db.purchases.push(purchase);
      return {
        redirect: `/hasil/${result.id}?unlocked=1`,
        purchase: { ref: purchase.ref, amount: purchase.amount },
      } as const;
    });

    if (!("redirect" in outcome)) return fail(outcome.error, outcome.status);
    return ok(outcome);
  }

  if (body.type === "session") {
    if (!user) return fail("Masuk ke akunmu terlebih dahulu untuk memesan sesi.", 401);

    const professional = getProfessional(asString(body.professionalSlug));
    if (!professional) return fail("Psikolog tidak ditemukan.", 404);

    const date = asString(body.date);
    const time = asString(body.time);
    if (!isBookableDate(date)) return fail("Tanggal sesi tidak tersedia. Pilih tanggal lain.");
    if (!isValidSlot(time)) return fail("Jam sesi tidak valid.");
    if (!isSlotAvailable(professional.slug, date, time)) {
      return fail("Jadwal ini sudah terisi. Silakan pilih jam lain.", 409);
    }

    const outcome = await mutateDb((db) => {
      const taken = db.bookings.some(
        (booking) =>
          booking.professionalSlug === professional.slug &&
          booking.date === date &&
          booking.time === time &&
          booking.status !== "cancelled",
      );
      if (taken) return { error: "Jadwal ini baru saja diambil. Pilih jam lain.", status: 409 } as const;

      const booking = {
        id: newId(),
        ref: orderRef("BKG"),
        userId: user.id,
        professionalSlug: professional.slug,
        professionalName: professional.name,
        date,
        time,
        price: professional.price,
        method: label,
        status: "confirmed" as const,
        createdAt: new Date().toISOString(),
      };
      db.bookings.push(booking);

      const purchase = {
        id: newId(),
        ref: orderRef("PAY"),
        userId: user.id,
        kind: "session" as const,
        refId: booking.id,
        label: `Sesi konseling — ${professional.name}, ${formatSessionDate(date)} ${time}`,
        amount: professional.price,
        method: label,
        status: "paid" as const,
        createdAt: new Date().toISOString(),
      };
      db.purchases.push(purchase);

      return {
        redirect: `/dashboard?booking=${booking.ref}`,
        booking: { ref: booking.ref, date, time },
      } as const;
    });

    if (!("redirect" in outcome)) return fail(outcome.error, outcome.status);
    return ok(outcome);
  }

  return fail("Jenis pembayaran tidak dikenal.");
}
