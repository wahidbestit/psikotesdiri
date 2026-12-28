import { COMMUNITY_TAGS } from "@/content/site";
import { newId } from "@/lib/crypto";
import { mutateDb } from "@/lib/db";
import { asString, fail, ok, readJson } from "@/lib/http";
import { getCurrentUser } from "@/lib/session";

type Body = { title?: string; body?: string; tag?: string };

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return fail("Masuk ke akunmu untuk memulai diskusi.", 401);

  const payload = await readJson<Body>(request);
  if (!payload) return fail("Data diskusi tidak valid.");

  const title = asString(payload.title);
  const body = asString(payload.body);
  const tag = asString(payload.tag);
  const allowedTags = COMMUNITY_TAGS.filter((item) => item !== "Semua") as readonly string[];

  if (title.length < 8 || title.length > 120) {
    return fail("Judul perlu diisi 8–120 karakter.");
  }
  if (body.length < 20 || body.length > 2000) {
    return fail("Isi diskusi perlu diisi 20–2.000 karakter.");
  }
  if (!allowedTags.includes(tag)) return fail("Pilih topik diskusi yang tersedia.");

  const topic = await mutateDb((db) => {
    const entry = {
      id: newId(),
      userId: user.id,
      authorName: user.name,
      title,
      body,
      tag,
      likes: 0,
      createdAt: new Date().toISOString(),
      replies: [],
    };
    db.topics.unshift(entry);
    return entry;
  });

  return ok({ id: topic.id }, 201);
}
