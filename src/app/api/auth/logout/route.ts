import { endSession } from "@/lib/session";
import { ok } from "@/lib/http";

export async function POST() {
  await endSession();
  return ok({ success: true });
}
