"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Heart, Loader2, Send } from "lucide-react";
import { cn } from "@/lib/utils";

export function LikeButton({
  topicId,
  initialLikes,
}: {
  topicId: string;
  initialLikes: number;
}) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);
  const [pending, setPending] = useState(false);

  async function like() {
    if (liked || pending) return;
    setPending(true);
    setLiked(true);
    setLikes((value) => value + 1);
    try {
      const response = await fetch(`/api/community/${topicId}/like`, { method: "POST" });
      if (!response.ok) throw new Error();
      const data = (await response.json()) as { likes?: number };
      if (typeof data.likes === "number") setLikes(data.likes);
    } catch {
      setLiked(false);
      setLikes((value) => Math.max(0, value - 1));
    } finally {
      setPending(false);
    }
  }

  return (
    <button
      type="button"
      onClick={like}
      aria-pressed={liked}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.74rem] font-semibold transition-colors",
        liked
          ? "border-clay/25 bg-clay-soft/70 text-clay"
          : "border-line bg-paper text-muted hover:border-line-strong hover:text-ink",
      )}
    >
      <Heart className={cn("h-3.5 w-3.5", liked && "fill-current")} />
      {likes}
      <span className="sr-only">suka</span>
    </button>
  );
}

export function ReplyForm({
  topicId,
  signedIn,
  loginHref,
}: {
  topicId: string;
  signedIn: boolean;
  loginHref: string;
}) {
  const router = useRouter();
  const [body, setBody] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      const response = await fetch(`/api/community/${topicId}/reply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body }),
      });
      const data = (await response.json()) as { error?: string };
      if (response.status === 401) {
        router.push(loginHref);
        return;
      }
      if (!response.ok || data.error) {
        throw new Error(data.error ?? "Balasan belum bisa dikirim.");
      }
      setBody("");
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Balasan belum bisa dikirim.");
    } finally {
      setPending(false);
    }
  }

  if (!signedIn) {
    return (
      <div className="rounded-2xl border border-line bg-cream/60 p-5 text-center">
        <p className="text-[0.84rem] leading-relaxed text-muted">
          Masuk untuk ikut berbagi pengalaman di diskusi ini.
        </p>
        <Link href={loginHref} className="btn btn-primary mt-3 px-5 py-2.5 text-[0.8rem]">
          Masuk atau daftar
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card p-4 sm:p-5">
      <label htmlFor="reply-body" className="field-label">
        Tulis balasan
      </label>
      <textarea
        id="reply-body"
        value={body}
        onChange={(event) => setBody(event.target.value)}
        rows={4}
        minLength={2}
        maxLength={1000}
        required
        placeholder="Tanggapi dengan empati. Ceritakan pengalamanmu bila nyaman."
        className="field resize-y"
      />
      {error && (
        <p role="alert" className="mt-2 text-[0.74rem] font-medium text-clay">
          {error}
        </p>
      )}
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-[0.66rem] text-muted">{body.length}/1000</p>
        <button
          type="submit"
          disabled={pending}
          className="btn btn-primary px-4 py-2 text-[0.8rem]"
        >
          {pending ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Send className="h-3.5 w-3.5" />
          )}
          Kirim balasan
        </button>
      </div>
    </form>
  );
}
