import { encryptJson, newId, orderRef } from "@/lib/crypto";
import { mutateDb } from "@/lib/db";
import { asBoolean, asString, fail, ok, readJson } from "@/lib/http";
import { ScoringError, scoreTest } from "@/lib/score";
import { getCurrentUser } from "@/lib/session";
import { getTest } from "@/content/tests";

type Body = {
  testSlug?: string;
  answers?: Record<string, unknown>;
  anonymous?: boolean;
};

export async function POST(request: Request) {
  const body = await readJson<Body>(request);
  if (!body) return fail("Data jawaban tidak valid.");

  const test = getTest(asString(body.testSlug));
  if (!test) return fail("Tes tidak ditemukan.", 404);

  if (!body.answers || typeof body.answers !== "object" || Array.isArray(body.answers)) {
    return fail("Jawaban tes tidak lengkap.");
  }

  const answers: Record<string, number> = {};
  for (const question of test.questions) {
    const value = body.answers[question.id];
    if (typeof value !== "number") {
      return fail("Semua pertanyaan harus dijawab sebelum hasil dihitung.");
    }
    answers[question.id] = value;
  }

  let computed;
  try {
    computed = scoreTest(test, answers);
  } catch (error) {
    if (error instanceof ScoringError) return fail(error.message);
    throw error;
  }

  const user = await getCurrentUser();
  const anonymous = asBoolean(body.anonymous);

  const result = await mutateDb((db) => {
    const entry = {
      id: newId(),
      ref: orderRef("PSK"),
      userId: user?.id ?? null,
      testSlug: test.slug,
      testTitle: test.title,
      anonymous,
      displayName: anonymous ? "Sahabat Anonim" : (user?.name ?? "Tamu"),
      answersEnc: encryptJson(answers),
      computed,
      unlocked: false,
      createdAt: new Date().toISOString(),
    };
    db.results.push(entry);
    return entry;
  });

  return ok({ id: result.id, ref: result.ref }, 201);
}
