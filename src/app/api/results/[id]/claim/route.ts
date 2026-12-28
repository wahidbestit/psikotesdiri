import { claimResult } from "@/lib/account";
import { mutateDb } from "@/lib/db";
import { fail, ok } from "@/lib/http";
import { getCurrentUser } from "@/lib/session";

export async function POST(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const user = await getCurrentUser();
  if (!user) return fail("Masuk ke akunmu terlebih dahulu.", 401);

  const claimed = await mutateDb((db) => claimResult(db, id, user.id, user.name));
  if (!claimed) {
    return fail("Hasil ini tidak dapat disimpan ke akun (sudah dimiliki atau mode anonim).", 409);
  }
  return ok({ success: true });
}
