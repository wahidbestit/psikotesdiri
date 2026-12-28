import { mutateDb } from "@/lib/db";
import { asString, fail, ok, readJson } from "@/lib/http";
import { getCurrentUser } from "@/lib/session";

export async function PATCH(request: Request) {
  const user = await getCurrentUser();
  if (!user) return fail("Masuk ke akunmu terlebih dahulu.", 401);

  const payload = await readJson<{ name?: string }>(request);
  const name = asString(payload?.name);
  if (name.length < 2 || name.length > 60) {
    return fail("Nama perlu diisi 2–60 karakter.");
  }

  await mutateDb((db) => {
    const record = db.users.find((item) => item.id === user.id);
    if (!record) return;
    record.name = name;
    for (const result of db.results) {
      if (result.userId === user.id && !result.anonymous) {
        result.displayName = name;
      }
    }
  });

  return ok({ name });
}
