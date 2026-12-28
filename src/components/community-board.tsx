"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Eye,
  Heart,
  Loader2,
  MessageCircle,
  PenLine,
  Plus,
  Search,
} from "lucide-react";
import type { CommunityTopic } from "@/lib/types";
import { cn, initials, timeAgo } from "@/lib/utils";

const TAG_STYLE: Record<string, string> = {
  "Self-care": "bg-sage text-forest",
  Karier: "bg-apricot-soft text-[#8a4e22]",
  Akademik: "bg-sky text-[#2f5f70]",
  Relasi: "bg-lilac text-[#5a4a7d]",
};

export function CommunityBoard({
  topics,
  tags,
  signedIn,
  loginHref,
}: {
  topics: CommunityTopic[];
  tags: readonly string[];
  signedIn: boolean;
  loginHref: string;
}) {
  const router = useRouter();
  const [activeTag, setActiveTag] = useState("Semua");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"baru" | "populer">("baru");
  const [composerOpen, setComposerOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tag, setTag] = useState(tags[1] ?? "Self-care");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const visible = topics
    .filter((topic) => activeTag === "Semua" || topic.tag === activeTag)
    .filter(
      (topic) =>
        !normalizedQuery ||
        topic.title.toLowerCase().includes(normalizedQuery) ||
        topic.body.toLowerCase().includes(normalizedQuery),
    )
    .sort((a, b) =>
      sort === "populer"
        ? b.likes + b.replies.length - (a.likes + a.replies.length)
        : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setNotice(null);

    try {
      const response = await fetch("/api/community", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, body, tag }),
      });
      const data = (await response.json()) as { error?: string; id?: string };
      if (response.status === 401) {
        router.push(loginHref);
        return;
      }
      if (!response.ok || data.error) {
        throw new Error(data.error ?? "Diskusi belum bisa dipublikasikan.");
      }
      setTitle("");
      setBody("");
      setComposerOpen(false);
      setNotice("Diskusimu sudah tampil di ruang komunitas.");
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Diskusi belum bisa dipublikasikan.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1 rounded-full border border-line bg-paper p-1">
          {(
            [
              ["baru", "Terbaru"],
              ["populer", "Paling ramai"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setSort(value)}
              aria-pressed={sort === value}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[0.76rem] font-semibold transition-colors",
                sort === value ? "bg-forest text-paper" : "text-muted hover:text-ink",
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1 sm:w-56">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari diskusi…"
              aria-label="Cari diskusi"
              className="field py-2 pl-9 text-[0.82rem]"
            />
          </div>
          {signedIn ? (
            <button
              type="button"
              onClick={() => setComposerOpen((value) => !value)}
              className="btn btn-primary shrink-0 px-4 py-2 text-[0.8rem]"
            >
              {composerOpen ? (
                "Tutup"
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  Mulai diskusi
                </>
              )}
            </button>
          ) : (
            <Link href={loginHref} className="btn btn-primary shrink-0 px-4 py-2 text-[0.8rem]">
              <PenLine className="h-3.5 w-3.5" />
              Masuk untuk menulis
            </Link>
          )}
        </div>
      </div>

      <div className="no-scrollbar mt-4 -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {tags.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setActiveTag(item)}
            aria-pressed={activeTag === item}
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-1.5 text-[0.74rem] font-semibold transition-colors",
              activeTag === item
                ? "border-forest bg-forest text-paper"
                : "border-line bg-paper text-muted hover:border-line-strong hover:text-ink",
            )}
          >
            {item}
          </button>
        ))}
      </div>

      {notice && (
        <p className="mt-4 rounded-xl border border-sage-deep bg-sage/40 px-3.5 py-2.5 text-[0.76rem] font-medium text-forest">
          {notice}
        </p>
      )}

      {composerOpen && (
        <form
          onSubmit={submit}
          className="animate-fade-in card mt-5 space-y-3.5 border-forest/30 p-5"
        >
          <div>
            <label htmlFor="topic-title" className="field-label">
              Judul diskusi
            </label>
            <input
              id="topic-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Contoh: Cara berhenti membandingkan diri dengan teman"
              minLength={8}
              maxLength={120}
              required
              className="field"
            />
          </div>
          <div>
            <label htmlFor="topic-body" className="field-label">
              Ceritamu
            </label>
            <textarea
              id="topic-body"
              value={body}
              onChange={(event) => setBody(event.target.value)}
              placeholder="Ceritakan dengan bebas. Hindari menyebut nama orang lain atau data pribadi yang sensitif."
              rows={5}
              minLength={20}
              maxLength={2000}
              required
              className="field resize-y"
            />
            <p className="mt-1 text-right text-[0.64rem] text-muted">{body.length}/2000</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <label htmlFor="topic-tag" className="field-label">
                Topik
              </label>
              <select
                id="topic-tag"
                value={tag}
                onChange={(event) => setTag(event.target.value)}
                className="field py-2"
              >
                {tags
                  .filter((item) => item !== "Semua")
                  .map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
              </select>
            </div>
            <button
              type="submit"
              disabled={pending}
              className="btn btn-primary px-5 py-2.5 text-[0.82rem]"
            >
              {pending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              Publikasikan
            </button>
          </div>
          {error && (
            <p role="alert" className="text-[0.76rem] font-medium text-clay">
              {error}
            </p>
          )}
          <p className="text-[0.68rem] leading-relaxed text-muted">
            Dengan mempublikasikan, kamu setuju untuk mengikuti aturan komunitas: saling
            menghormati, tanpa ujaran kebencian, dan tanpa data pribadi orang lain.
          </p>
        </form>
      )}

      <ul className="mt-5 space-y-3">
        {visible.map((topic) => (
          <li key={topic.id}>
            <Link
              href={`/komunitas/${topic.id}`}
              className="group card block p-5 transition-colors hover:border-line-strong"
            >
              <div className="flex items-start gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mist text-[0.66rem] font-bold text-ink/70">
                  {initials(topic.authorName)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-[0.6rem] font-bold tracking-wide uppercase",
                        TAG_STYLE[topic.tag] ?? "bg-mist text-muted",
                      )}
                    >
                      {topic.tag}
                    </span>
                    <span className="text-[0.68rem] text-muted">
                      {topic.authorName} · {timeAgo(topic.createdAt)}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-[1.25rem] leading-snug text-ink transition-colors group-hover:text-forest">
                    {topic.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[0.82rem] leading-relaxed text-muted">
                    {topic.body}
                  </p>
                  <div className="mt-3 flex items-center gap-4 text-[0.7rem] font-medium text-muted">
                    <span className="inline-flex items-center gap-1">
                      <MessageCircle className="h-3.5 w-3.5" />
                      {topic.replies.length} balasan
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Heart className="h-3.5 w-3.5" />
                      {topic.likes}
                    </span>
                    <span className="ml-auto inline-flex items-center gap-1 text-forest">
                      Baca
                      <Eye className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {visible.length === 0 && (
        <p className="mt-6 rounded-2xl border border-line bg-paper/60 p-6 text-center text-sm text-muted">
          Belum ada diskusi yang cocok. Coba kata kunci lain atau mulai topik baru.
        </p>
      )}
    </div>
  );
}
