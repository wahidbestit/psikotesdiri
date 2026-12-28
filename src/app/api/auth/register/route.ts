import { hashPassword, newId } from "@/lib/crypto";
import { claimResult } from "@/lib/account";
import { mutateDb } from "@/lib/db";
import { asString, fail, ok, readJson } from "@/lib/http";
import { startSession } from "@/lib/session";

type Body = {
  name?: string;
  email?: string;
  password?: string;
  claimResultId?: string;
};

export async function POST(request: Request) {
  const body = await readJson<Body>(request);
  if (!body) return fail("Data pendaftaran tidak valid.");

  const name = asString(body.name);
  const email = asString(body.email).toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";

  if (name.length < 2 || name.length > 60) {
    return fail("Nama perlu diisi antara 2–60 karakter.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return fail("Alamat email belum valid.");
  }
  if (password.length < 8) {
    return fail("Kata sandi minimal 8 karakter.");
  }
  if (password.length > 100) {
    return fail("Kata sandi terlalu panjang.");
  }

  const created = await mutateDb((db) => {
    if (db.users.some((user) => user.email === email)) {
      return { error: "Email ini sudah terdaftar. Silakan masuk." } as const;
    }
    const user = {
      id: newId(),
      name,
      email,
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString(),
    };
    db.users.push(user);
    if (body.claimResultId) {
      claimResult(db, body.claimResultId, user.id, user.name);
    }
    return {
      user: { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt },
    } as const;
  });

  const account = created.user;
  if (!account) return fail(created.error ?? "Pendaftaran belum berhasil.", 409);

  await startSession(account.id);
  return ok({ user: account }, 201);
}
