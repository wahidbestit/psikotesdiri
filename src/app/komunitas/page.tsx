import type { Metadata } from "next";
import { HeartHandshake, MessageCircle, ShieldCheck, Users } from "lucide-react";
import { CommunityBoard } from "@/components/community-board";
import { COMMUNITY_TAGS, SITE } from "@/content/site";
import { readDb } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Komunitas",
  description:
    "Ruang berbagi cerita yang aman dan saling menghormati antar pejuang kesehatan mental.",
};

export default async function CommunityPage() {
  const user = await getCurrentUser();
  const db = await readDb();
  const topics = [...db.topics].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
  const replyCount = topics.reduce((total, topic) => total + topic.replies.length, 0);
  const authors = new Set(topics.map((topic) => topic.authorName));

  return (
    <>
      <section className="grain relative overflow-hidden border-b border-line bg-lilac/45">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-12 h-56 w-56 rounded-full border border-ink/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-10 h-48 w-48 rounded-full bg-paper/40"
        />
        <div className="container-x relative py-12 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">
                <Users className="h-3.5 w-3.5" />
                Komunitas
              </p>
              <h1 className="mt-4 text-[2.45rem] leading-[1.02] sm:text-[3.3rem]">
                Tidak harus sendiri dalam memahami semuanya.
              </h1>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/70">
                Ruang berbagi cerita, pertanyaan, dan hal kecil yang membantu. Anonim atau
                dengan nama panggilan — pilihanmu.
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-4 rounded-2xl border border-ink/10 bg-paper/70 p-5 backdrop-blur">
              <div>
                <dt className="text-[0.64rem] font-medium text-muted">diskusi</dt>
                <dd className="mt-1 font-display text-2xl leading-none">{topics.length}</dd>
              </div>
              <div>
                <dt className="text-[0.64rem] font-medium text-muted">balasan</dt>
                <dd className="mt-1 font-display text-2xl leading-none">{replyCount}</dd>
              </div>
              <div>
                <dt className="text-[0.64rem] font-medium text-muted">penulis</dt>
                <dd className="mt-1 font-display text-2xl leading-none">{authors.size}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="container-x py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_19rem] lg:items-start lg:gap-12">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="eyebrow">Ruang diskusi</p>
                <h2 className="mt-2 text-2xl sm:text-3xl">Cerita terbaru</h2>
              </div>
            </div>

            <div className="mt-6">
              <CommunityBoard
                topics={topics}
                tags={COMMUNITY_TAGS}
                signedIn={Boolean(user)}
                loginHref="/masuk?next=/komunitas"
              />
            </div>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24">
            <div className="card p-5">
              <div className="flex items-center gap-2 text-forest">
                <ShieldCheck className="h-4 w-4" />
                <p className="text-[0.66rem] font-bold tracking-[0.1em] uppercase">
                  Aturan komunitas
                </p>
              </div>
              <ul className="mt-3 space-y-2.5 text-[0.78rem] leading-relaxed text-muted">
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-forest" />
                  Hormati pengalaman orang lain; tidak ada cerita yang terlalu kecil.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-forest" />
                  Jangan membagikan data pribadi diri sendiri atau orang lain.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-forest" />
                  Hindari diagnosis atau menyarankan penghentian pengobatan.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-forest" />
                  Diskusi tidak menggantikan bantuan profesional.
                </li>
              </ul>
            </div>

            <div className="card p-5">
              <MessageCircle className="h-5 w-5 text-forest" />
              <p className="mt-3 text-[0.84rem] font-semibold text-ink">
                Sedang butuh didengar sekarang?
              </p>
              <p className="mt-1 text-[0.76rem] leading-relaxed text-muted">
                Komunitas bisa menjadi teman, tetapi sesi dengan psikolog memberi ruang yang
                lebih terarah dan rahasia.
              </p>
              <a
                href="/konseling"
                className="mt-3 inline-block text-[0.76rem] font-semibold text-forest underline underline-offset-2"
              >
                Lihat layanan konseling
              </a>
            </div>

            <div className="rounded-2xl border border-clay/20 bg-clay-soft/50 p-4">
              <p className="text-[0.7rem] font-bold text-clay">{SITE.crisis.label}</p>
              <p className="mt-1 text-[0.72rem] leading-relaxed text-[#6d3a2c]">
                {SITE.crisis.text}
              </p>
            </div>

            <div className="flex items-start gap-2 rounded-2xl bg-mist/70 p-4 text-[0.7rem] leading-relaxed text-muted">
              <HeartHandshake className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
              Diskusi dimoderasi. Laporan konten bisa dikirim ke halo@{SITE.domain}.
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
