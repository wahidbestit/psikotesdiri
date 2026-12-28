import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ClipboardCheck,
  Clock,
  Lock,
  MessageCircle,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Unlock,
  Video,
} from "lucide-react";
import { ProfileForm } from "@/components/profile-form";
import { ProgressChart } from "@/components/progress-chart";
import { TestIcon } from "@/components/test-icon";
import { Avatar, EmptyState } from "@/components/ui";
import { getProfessional } from "@/content/professionals";
import { SITE } from "@/content/site";
import { getTest } from "@/content/tests";
import { readDb } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";
import type { AssessmentResult } from "@/lib/types";
import {
  ACCENT,
  TONE,
  cn,
  formatDate,
  formatRupiah,
  formatShortDate,
  formatSessionDate,
  greeting,
  initials,
} from "@/lib/utils";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Riwayat tes, perkembangan, jadwal konseling, dan pesananmu.",
};

function groupByTest(results: AssessmentResult[]) {
  const groups = new Map<string, AssessmentResult[]>();
  for (const result of results) {
    const list = groups.get(result.testSlug) ?? [];
    list.push(result);
    groups.set(result.testSlug, list);
  }
  return [...groups.entries()]
    .map(([slug, items]) => {
      const timeline = [...items].sort(
        (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      );
      return { slug, timeline, latest: timeline[timeline.length - 1] };
    })
    .sort(
      (a, b) =>
        new Date(b.latest.createdAt).getTime() - new Date(a.latest.createdAt).getTime(),
    );
}

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/masuk?next=/dashboard");

  const db = await readDb();
  const myResults = db.results
    .filter((result) => result.userId === user.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const groups = groupByTest(myResults);

  const now = new Date();
  const today = `${now.getFullYear()}-${`${now.getMonth() + 1}`.padStart(2, "0")}-${`${now.getDate()}`.padStart(2, "0")}`;

  const myBookings = db.bookings
    .filter((booking) => booking.userId === user.id)
    .sort((a, b) => `${b.date}T${b.time}`.localeCompare(`${a.date}T${a.time}`));
  const upcoming = myBookings
    .filter((booking) => booking.status === "confirmed" && booking.date >= today)
    .sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`));
  const past = myBookings.filter(
    (booking) => booking.status !== "confirmed" || booking.date < today,
  );

  const myPurchases = db.purchases
    .filter((purchase) => purchase.userId === user.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const unlockedCount = myResults.filter((result) => result.unlocked).length;
  const myTopics = db.topics.filter((topic) => topic.userId === user.id).length;
  const firstResult = myResults[myResults.length - 1];

  const stats = [
    { value: `${myResults.length}`, label: "tes selesai" },
    { value: `${unlockedCount}`, label: "laporan terbuka" },
    { value: `${upcoming.length}`, label: "sesi terjadwal" },
    { value: `${myTopics}`, label: "topik komunitas" },
  ];

  return (
    <>
      <section className="grain relative overflow-hidden border-b border-line bg-forest-deep text-cream">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 h-72 w-72 rounded-full border border-cream/10"
        />
        <div className="container-x relative py-10 sm:py-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 text-[0.66rem] font-bold tracking-[0.16em] text-cream/60 uppercase">
                <Sparkles className="h-3.5 w-3.5 text-apricot" />
                Ruang pribadimu
              </p>
              <h1 className="mt-4 text-[2.3rem] leading-[1.05] sm:text-[3rem]">
                {greeting()}, {user.name.split(" ")[0]}.
              </h1>
              <p className="mt-3 max-w-xl text-[0.9rem] leading-relaxed text-cream/70">
                {myResults.length > 0
                  ? "Ini gambaran perjalananmu sejauh ini. Tidak perlu terburu-buru — yang penting kamu terus mengenal diri."
                  : "Belum ada tes yang tersimpan. Mulailah dari satu asesmen singkat untuk melihat gambaran awal dirimu."}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link href="/tes" className="btn btn-light text-[0.84rem]">
                Mulai tes
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/konseling"
                className="btn border border-cream/25 text-[0.84rem] text-cream hover:bg-cream/10"
              >
                Cari psikolog
              </Link>
            </div>
          </div>

          <dl className="mt-9 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-[0.66rem] font-medium tracking-wide text-cream/55">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-display text-3xl leading-none">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="container-x py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:items-start lg:gap-12">
          <div className="min-w-0 space-y-12">
            <section id="perkembangan" className="scroll-mt-24">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">Progress tracking</p>
                  <h2 className="mt-2 text-2xl sm:text-3xl">Perkembanganmu</h2>
                </div>
                {myResults.length > 0 && (
                  <span className="hidden text-[0.72rem] text-muted sm:block">
                    Diperbarui dari tes terakhir
                  </span>
                )}
              </div>

              {groups.length === 0 ? (
                <div className="mt-5">
                  <EmptyState
                    icon={<ClipboardCheck className="h-6 w-6" />}
                    title="Belum ada jejak tes"
                    description="Setiap tes yang kamu simpan ke akun akan muncul di sini, lengkap dengan perubahan skor dari waktu ke waktu."
                    action={
                      <Link href="/tes" className="btn btn-primary text-[0.84rem]">
                        Pilih tes pertamamu
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    }
                  />
                </div>
              ) : (
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {groups.map((group) => {
                    const test = getTest(group.slug);
                    const tone = group.latest.computed.tone;
                    const previous = group.timeline[group.timeline.length - 2];
                    const delta = previous
                      ? group.latest.computed.total.percent - previous.computed.total.percent
                      : null;
                    return (
                      <article key={group.slug} className="card p-5">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={cn(
                                "flex h-9 w-9 items-center justify-center rounded-xl",
                                test ? ACCENT[test.accent].soft : "bg-mist",
                                test ? ACCENT[test.accent].text : "text-muted",
                              )}
                            >
                              {test ? (
                                <TestIcon icon={test.icon} className="h-4 w-4" />
                              ) : (
                                <ClipboardCheck className="h-4 w-4" />
                              )}
                            </span>
                            <div>
                              <p className="text-[0.86rem] leading-tight font-semibold text-ink">
                                {test?.shortTitle ?? group.latest.testTitle}
                              </p>
                              <p className="mt-0.5 text-[0.66rem] text-muted">
                                {group.timeline.length} sesi tes
                              </p>
                            </div>
                          </div>
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-[0.6rem] font-bold tracking-wide uppercase",
                              TONE[tone].className,
                            )}
                          >
                            {group.latest.computed.bandLabel ?? "Profil"}
                          </span>
                        </div>

                        <div className="mt-4">
                          <ProgressChart
                            tone={tone}
                            points={group.timeline.map((item) => ({
                              label: formatShortDate(item.createdAt),
                              percent: item.computed.total.percent,
                            }))}
                          />
                        </div>

                        <div className="mt-3 flex items-center justify-between border-t border-line/80 pt-3">
                          <p className="text-[0.7rem] text-muted">
                            Skor terakhir{" "}
                            <span className="font-semibold text-ink">
                              {group.latest.computed.total.percent}%
                            </span>
                            {delta !== null && (
                              <span
                                className={cn(
                                  "ml-1.5 font-semibold",
                                  delta > 0
                                    ? "text-forest"
                                    : delta < 0
                                      ? "text-[#8a4e22]"
                                      : "text-muted",
                                )}
                              >
                                · {delta > 0 ? "+" : ""}
                                {delta} poin
                              </span>
                            )}
                          </p>
                          <Link
                            href={`/hasil/${group.latest.id}`}
                            className="text-[0.72rem] font-semibold text-forest hover:underline"
                          >
                            Lihat hasil
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            <section id="riwayat" className="scroll-mt-24">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">Arsip</p>
                  <h2 className="mt-2 text-2xl sm:text-3xl">Riwayat tes</h2>
                </div>
                <span className="text-[0.72rem] text-muted">
                  {myResults.length} hasil tersimpan
                </span>
              </div>

              {myResults.length === 0 ? (
                <p className="mt-4 rounded-2xl border border-line bg-paper/60 p-5 text-[0.84rem] leading-relaxed text-muted">
                  Hasil tes yang kamu klaim setelah masuk akan tersimpan otomatis di sini.
                  Ingin mengerjakan sekarang?{" "}
                  <Link href="/tes" className="font-semibold text-forest">
                    Lihat semua tes
                  </Link>
                  .
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-paper">
                  {myResults.slice(0, 10).map((result) => {
                    const test = getTest(result.testSlug);
                    return (
                      <li key={result.id}>
                        <Link
                          href={`/hasil/${result.id}`}
                          className="flex items-center gap-3.5 px-4 py-4 transition-colors hover:bg-cream/60 sm:px-5"
                        >
                          <span
                            className={cn(
                              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                              test ? ACCENT[test.accent].soft : "bg-mist",
                              test ? ACCENT[test.accent].text : "text-muted",
                            )}
                          >
                            {test ? (
                              <TestIcon icon={test.icon} className="h-4.5 w-4.5" />
                            ) : (
                              <ClipboardCheck className="h-4.5 w-4.5" />
                            )}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[0.86rem] font-semibold text-ink">
                              {result.testTitle}
                            </p>
                            <p className="mt-0.5 text-[0.7rem] text-muted">
                              {formatDate(result.createdAt)} · {result.ref}
                            </p>
                          </div>
                          <div className="hidden max-w-[12rem] text-right sm:block">
                            <p className="truncate text-[0.76rem] font-medium text-ink/80">
                              {result.computed.headline}
                            </p>
                            <p className="text-[0.66rem] text-muted">
                              {result.computed.total.percent}% ·{" "}
                              {result.computed.bandLabel ?? "Profil"}
                            </p>
                          </div>
                          <span
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream text-muted"
                            aria-hidden="true"
                          >
                            {result.unlocked ? (
                              <Unlock className="h-3.5 w-3.5" />
                            ) : (
                              <Lock className="h-3.5 w-3.5" />
                            )}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}

              {firstResult && (
                <p className="mt-3 text-[0.7rem] text-muted">
                  Perjalanan pertamamu dimulai {formatDate(firstResult.createdAt)}. Skor
                  adalah potret saat ini, bukan label permanen.
                </p>
              )}
            </section>

            <section id="sesi" className="scroll-mt-24">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">Konseling</p>
                  <h2 className="mt-2 text-2xl sm:text-3xl">Jadwal sesi</h2>
                </div>
                <Link
                  href="/konseling"
                  className="inline-flex items-center gap-1 text-[0.76rem] font-semibold text-forest"
                >
                  Booking baru
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {upcoming.length === 0 ? (
                <p className="mt-4 rounded-2xl border border-line bg-paper/60 p-5 text-[0.84rem] leading-relaxed text-muted">
                  Belum ada sesi yang dijadwalkan. Kamu bisa memilih psikolog dan jam yang
                  paling nyaman untukmu.{" "}
                  <Link href="/konseling" className="font-semibold text-forest">
                    Lihat direktori
                  </Link>
                  .
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {upcoming.map((booking) => {
                    const professional = getProfessional(booking.professionalSlug);
                    return (
                      <article key={booking.id} className="card p-5">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-center gap-3.5">
                            <Avatar
                              name={booking.professionalName}
                              accent={professional?.accent ?? "sage"}
                              size="md"
                            />
                            <div>
                              <p className="text-[0.9rem] font-semibold text-ink">
                                {booking.professionalName}
                              </p>
                              <p className="text-[0.72rem] text-muted">
                                {professional?.title ?? "Sesi konseling"}
                              </p>
                              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.72rem] text-ink/75">
                                <span className="inline-flex items-center gap-1">
                                  <CalendarDays className="h-3.5 w-3.5 text-forest" />
                                  {formatSessionDate(booking.date)}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="h-3.5 w-3.5 text-forest" />
                                  {booking.time} WIB
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="chip bg-sage/60 text-forest">
                              <Video className="h-3 w-3" />
                              Video call
                            </span>
                            <span className="chip">Ref {booking.ref}</span>
                          </div>
                        </div>
                        <div className="mt-4 flex items-start gap-2 rounded-xl bg-cream/70 px-3.5 py-2.5 text-[0.72rem] leading-relaxed text-muted">
                          <Video className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" />
                          Tautan ruang video akan aktif 15 menit sebelum sesi. Pada mode
                          demo, tautan tidak dikirim secara nyata.
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {past.length > 0 && (
                <details className="mt-3 rounded-2xl border border-line bg-paper/60 px-4 py-3">
                  <summary className="cursor-pointer text-[0.78rem] font-semibold text-ink">
                    Riwayat sesi sebelumnya ({past.length})
                  </summary>
                  <ul className="mt-3 space-y-2.5">
                    {past.map((booking) => (
                      <li
                        key={booking.id}
                        className="flex flex-wrap items-center justify-between gap-2 border-t border-line/70 pt-2.5 text-[0.76rem] first:border-0 first:pt-0"
                      >
                        <span className="text-ink/80">
                          {booking.professionalName} · {formatShortDate(`${booking.date}T00:00:00`)}
                        </span>
                        <span className="text-muted">
                          {booking.time} · {booking.status === "cancelled" ? "Dibatalkan" : "Selesai"}
                        </span>
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </section>

            <section id="pesanan" className="scroll-mt-24">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">Transaksi</p>
                  <h2 className="mt-2 text-2xl sm:text-3xl">Pesanan</h2>
                </div>
                <span className="text-[0.72rem] text-muted">
                  {myPurchases.length} pesanan
                </span>
              </div>

              {myPurchases.length === 0 ? (
                <p className="mt-4 rounded-2xl border border-line bg-paper/60 p-5 text-[0.84rem] leading-relaxed text-muted">
                  Belum ada pembelian. Laporan lengkap dan sesi konseling akan tercatat di
                  sini setelah dibayar.
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-paper">
                  {myPurchases.map((purchase) => (
                    <li
                      key={purchase.id}
                      className="flex items-center gap-3.5 px-4 py-4 sm:px-5"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mist text-muted">
                        <ReceiptText className="h-4.5 w-4.5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[0.84rem] font-semibold text-ink">
                          {purchase.label}
                        </p>
                        <p className="mt-0.5 text-[0.68rem] text-muted">
                          {purchase.ref} · {formatDate(purchase.createdAt)} ·{" "}
                          {purchase.method}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[0.82rem] font-semibold text-ink">
                          {formatRupiah(purchase.amount)}
                        </p>
                        <p className="text-[0.62rem] font-semibold tracking-wide text-forest uppercase">
                          {purchase.status === "paid" ? "Lunas · demo" : purchase.status}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24">
            <section id="profil" className="card scroll-mt-24 p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-[0.9rem] font-bold text-paper">
                  {initials(user.name)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[0.92rem] font-semibold text-ink">
                    {user.name}
                  </p>
                  <p className="truncate text-[0.7rem] text-muted">{user.email}</p>
                  <p className="mt-0.5 text-[0.64rem] text-muted">
                    Anggota sejak {formatDate(user.createdAt)}
                  </p>
                </div>
              </div>
              <ProfileForm name={user.name} email={user.email} />
            </section>

            <div className="card p-5">
              <div className="flex items-center gap-2 text-forest">
                <ShieldCheck className="h-4 w-4" />
                <p className="text-[0.66rem] font-bold tracking-[0.1em] uppercase">
                  Privasi data
                </p>
              </div>
              <p className="mt-2 text-[0.76rem] leading-relaxed text-muted">
                Jawaban mentah tes disimpan terenkripsi. Hasil hanya bisa dibuka melalui
                tautan pribadimu. Kamu dapat mengerjakan tes anonim tanpa akun kapan saja.
              </p>
              <Link
                href="/tentang#privasi"
                className="mt-3 inline-flex items-center gap-1 text-[0.74rem] font-semibold text-forest"
              >
                Pelajari kebijakan
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="card p-5">
              <div className="flex items-center gap-2 text-forest">
                <MessageCircle className="h-4 w-4" />
                <p className="text-[0.66rem] font-bold tracking-[0.1em] uppercase">
                  Komunitas
                </p>
              </div>
              <p className="mt-2 text-[0.76rem] leading-relaxed text-muted">
                Cerita orang lain bisa jadi cermin. Bagikan pengalamanmu secara anonim di
                ruang komunitas yang moderat.
              </p>
              <Link
                href="/komunitas"
                className="mt-3 inline-flex items-center gap-1 text-[0.74rem] font-semibold text-forest"
              >
                Buka komunitas
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="rounded-2xl border border-clay/20 bg-clay-soft/50 p-4">
              <p className="text-[0.7rem] font-bold text-clay">{SITE.crisis.label}</p>
              <p className="mt-1 text-[0.72rem] leading-relaxed text-[#6d3a2c]">
                {SITE.crisis.text}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
