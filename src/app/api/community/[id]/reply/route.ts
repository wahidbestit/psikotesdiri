import { newId } from "@/lib/crypto";
import { mutateDb } from "@/lib/db";
import { asString, fail, ok, readJson } from "@/lib/http";
import { getCurrentUser } from "@/lib/session";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const user = await getCurrentUser();
  if (!user) return fail("Masuk ke akunmu untuk membalas diskusi.", 401);

  const payload = await readJson<{ body?: string }>(request);
  const body = asString(payload?.body);
  if (body.length < 2 || body.length > 1000) {
    return fail("Balasan perlu diisi 2–1.000 karakter.");
  }

  const created = await mutateDb((db) => {
    const topic = db.topics.find((item) => item.id === id);
    if (!topic) return false;
    topic.replies.push({
      id: newId(),
      userId: user.id,
      authorName: user.name,
      body,
      createdAt: new Date().toISOString(),
    });
    return true;
  });

  if (!created) return fail("Diskusi tidak ditemukan.", 404);
  return ok({ success: true }, 201);
}
