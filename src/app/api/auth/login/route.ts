import { verifyPassword } from "@/lib/crypto";
import { claimResult } from "@/lib/account";
import { mutateDb } from "@/lib/db";
import { asString, fail, ok, readJson } from "@/lib/http";
import { startSession } from "@/lib/session";

type Body = { email?: string; password?: string; claimResultId?: string };

export async function POST(request: Request) {
  const body = await readJson<Body>(request);
  if (!body) return fail("Data masuk tidak valid.");

  const email = asString(body.email).toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";
  if (!email || !password) return fail("Email dan kata sandi wajib diisi.");

  const result = await mutateDb((db) => {
    const user = db.users.find((item) => item.email === email);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return { error: "Email atau kata sandi salah." } as const;
    }
    if (body.claimResultId) {
      claimResult(db, body.claimResultId, user.id, user.name);
    }
    return {
      user: { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt },
    } as const;
  });

  const signedIn = result.user;
  if (!signedIn) return fail(result.error ?? "Email atau kata sandi salah.", 401);

  await startSession(signedIn.id);
  return ok({ user: signedIn });
}
