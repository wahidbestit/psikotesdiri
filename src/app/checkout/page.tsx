import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { CheckoutClient } from "@/components/checkout-client";
import { SITE } from "@/content/site";
import { getProfessional } from "@/content/professionals";
import type { CheckoutItem } from "@/lib/checkout-types";
import { readDb } from "@/lib/db";
import { isBookableDate, isValidSlot } from "@/lib/schedule";
import { getCurrentUser } from "@/lib/session";
import { formatSessionDate, formatShortDate } from "@/lib/utils";

type Props = {
  searchParams: Promise<{
    type?: string;
    report?: string;
    pro?: string;
    date?: string;
    time?: string;
  }>;
};

export const metadata: Metadata = {
  title: "Checkout",
  description: "Selesaikan pembayaran laporan lengkap atau sesi konseling.",
  robots: { index: false, follow: false },
};

export default async function CheckoutPage({ searchParams }: Props) {
  const query = await searchParams;
  const user = await getCurrentUser();

  let item: CheckoutItem;
  let backHref: string;

  if (query.type === "report") {
    const reportId = query.report?.trim();
    if (!reportId) notFound();

    const db = await readDb();
    const result = db.results.find((entry) => entry.id === reportId);
    if (!result) notFound();
    if (result.userId && result.userId !== user?.id) notFound();
    if (result.unlocked) redirect(`/hasil/${result.id}`);

    item = {
      kind: "report",
      title: `Laporan lengkap — ${result.testTitle}`,
      subtitle: "Analisis mendalam, panduan pertumbuhan, dan rekomendasi personal.",
      amount: SITE.reportPrice,
      reportId: result.id,
      meta: [
        { label: "Kode hasil", value: result.ref },
        { label: "Tes", value: result.testTitle },
        { label: "Dikerjakan", value: formatShortDate(result.createdAt) },
        { label: "Akses", value: "Permanen lewat tautan hasil" },
      ],
    };
    backHref = `/hasil/${result.id}`;
  } else if (query.type === "session") {
    const professional = getProfessional(query.pro?.trim() ?? "");
    if (!professional) notFound();

    const date = query.date?.trim() ?? "";
    const time = query.time?.trim() ?? "";
    if (!isBookableDate(date) || !isValidSlot(time)) {
      redirect(`/konseling/${professional.slug}#jadwal`);
    }

    const next = `/checkout?${new URLSearchParams({
      type: "session",
      pro: professional.slug,
      date,
      time,
    }).toString()}`;

    if (!user) {
      redirect(`/masuk?next=${encodeURIComponent(next)}`);
    }

    item = {
      kind: "session",
      title: `Sesi konseling — ${professional.name}`,
      subtitle: `${professional.title} · 50 menit · video call`,
      amount: professional.price,
      proSlug: professional.slug,
      date,
      time,
      meta: [
        { label: "Psikolog", value: professional.name },
        { label: "Tanggal", value: formatSessionDate(date) },
        { label: "Jam", value: `${time} WIB` },
        { label: "Durasi", value: "50 menit" },
        { label: "Format", value: "Video call privat" },
      ],
    };
    backHref = `/konseling/${professional.slug}#jadwal`;
  } else {
    notFound();
  }

  const loginNext =
    item.kind === "report" ? `/checkout?type=report&report=${item.reportId}` : backHref;

  return (
    <CheckoutClient
      item={item}
      user={user ? { name: user.name, email: user.email } : null}
      backHref={backHref}
      loginHref={`/masuk?next=${encodeURIComponent(loginNext)}`}
      signedIn={Boolean(user)}
    />
  );
}
