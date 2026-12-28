import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, MessageCircle, ShieldCheck } from "lucide-react";
import { LikeButton, ReplyForm } from "@/components/community-thread";
import { SITE } from "@/content/site";
import { readDb } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";
import { cn, initials, timeAgo } from "@/lib/utils";

type Props = { params: Promise<{ id: string }> };

const TAG_STYLE: Record<string, string> = {
  "Self-care": "bg-sage text-forest",
  Karier: "bg-apricot-soft text-[#8a4e22]",
  Akademik: "bg-sky text-[#2f5f70]",
  Relasi: "bg-lilac text-[#5a4a7d]",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const db = await readDb();
  const topic = db.topics.find((item) => item.id === id);
  if (!topic) return { title: "Diskusi tidak ditemukan" };
  return {
    title: topic.title,
    description: topic.body.slice(0, 150),
  };
}

export default async function TopicPage({ params }: Props) {
  const { id } = await params;
  const db = await readDb();
  const topic = db.topics.find((item) => item.id === id);
  if (!topic) notFound();

  const user = await getCurrentUser();
  const loginHref = `/masuk?next=${encodeURIComponent(`/komunitas/${topic.id}`)}`;
  const related = db.topics
    .filter((item) => item.id !== topic.id && item.tag === topic.tag)
    .slice(0, 3);

  return (
    <div className="container-x py-8 sm:py-12">
      <Link
        href="/komunitas"
        className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Semua diskusi
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-12">
        <main className="min-w-0">
          <article className="card p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-[0.62rem] font-bold tracking-wide uppercase",
                  TAG_STYLE[topic.tag] ?? "bg-mist text-muted",
                )}
              >
                {topic.tag}
              </span>
              <span className="text-[0.7rem] text-muted">{timeAgo(topic.createdAt)}</span>
            </div>

            <h1 className="mt-4 text-[1.9rem] leading-[1.12] sm:text-[2.4rem]">
              {topic.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mist text-[0.66rem] font-bold text-ink/70">
                  {initials(topic.authorName)}
                </span>
                <div>
                  <p className="text-[0.8rem] font-semibold text-ink">{topic.authorName}</p>
                  <p className="text-[0.64rem] text-muted">Anggota komunitas</p>
                </div>
              </div>
              <LikeButton topicId={topic.id} initialLikes={topic.likes} />
            </div>

            <p className="mt-5 text-[0.94rem] leading-[1.85] whitespace-pre-line text-ink/85">
              {topic.body}
            </p>

            <div className="mt-6 flex items-start gap-2.5 rounded-2xl bg-cream/70 px-4 py-3 text-[0.72rem] leading-relaxed text-muted">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
              Diskusi ini bersifat suportif, bukan pengganti terapi. Jika kondisimu
              memburuk, hubungi profesional atau layanan darurat.
            </div>
          </article>

          <section className="mt-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl">
                {topic.replies.length} balasan
              </h2>
              <span className="text-[0.7rem] text-muted">Urut dari terlama</span>
            </div>

            <ul className="mt-4 space-y-3">
              {topic.replies.map((reply, index) => (
                <li key={reply.id} className="card p-4 sm:p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sage/60 text-[0.62rem] font-bold text-forest">
                      {initials(reply.authorName)}
                    </span>
                    <div>
                      <p className="text-[0.78rem] font-semibold text-ink">
                        {reply.authorName}
                      </p>
                      <p className="text-[0.62rem] text-muted">
                        {timeAgo(reply.createdAt)} · balasan {index + 1}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-[0.86rem] leading-relaxed whitespace-pre-line text-ink/80">
                    {reply.body}
                  </p>
                </li>
              ))}
            </ul>

            {topic.replies.length === 0 && (
              <p className="mt-4 rounded-2xl border border-dashed border-line-strong bg-paper/50 p-5 text-center text-[0.82rem] text-muted">
                Belum ada balasan. Kamu bisa menjadi yang pertama mendengarkan.
              </p>
            )}

            <div className="mt-5">
              <ReplyForm
                topicId={topic.id}
                signedIn={Boolean(user)}
                loginHref={loginHref}
              />
            </div>
          </section>
        </main>

        <aside className="space-y-4 lg:sticky lg:top-24">
          <div className="card p-5">
            <div className="flex items-center gap-2 text-forest">
              <MessageCircle className="h-4 w-4" />
              <p className="text-[0.66rem] font-bold tracking-[0.1em] uppercase">
                Diskusi serupa
              </p>
            </div>
            {related.length === 0 ? (
              <p className="mt-2 text-[0.76rem] leading-relaxed text-muted">
                Belum ada diskusi lain dengan topik {topic.tag}.
              </p>
            ) : (
              <ul className="mt-3 space-y-3">
                {related.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/komunitas/${item.id}`}
                      className="group block border-b border-line/70 pb-3 last:border-0 last:pb-0"
                    >
                      <p className="text-[0.8rem] leading-snug font-semibold text-ink group-hover:text-forest">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[0.64rem] text-muted">
                        {item.replies.length} balasan · {timeAgo(item.createdAt)}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="card bg-forest-deep p-5 text-cream">
            <p className="font-display text-xl leading-snug">Ingin ruang yang lebih privat?</p>
            <p className="mt-2 text-[0.76rem] leading-relaxed text-cream/65">
              Sesi konseling memberi kamu waktu khusus bersama psikolog.
            </p>
            <Link
              href="/konseling"
              className="mt-4 inline-flex items-center gap-1 text-[0.78rem] font-semibold text-apricot"
            >
              Lihat psikolog
              <ArrowUpRight className="h-3.5 w-3.5" />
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
  );
}
