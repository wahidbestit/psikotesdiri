import { mutateDb } from "@/lib/db";
import { fail, ok } from "@/lib/http";

export async function POST(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;

  const likes = await mutateDb((db) => {
    const topic = db.topics.find((item) => item.id === id);
    if (!topic) return null;
    topic.likes += 1;
    return topic.likes;
  });

  if (likes === null) return fail("Diskusi tidak ditemukan.", 404);
  return ok({ likes });
}
