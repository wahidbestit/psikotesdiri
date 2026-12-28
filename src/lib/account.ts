import "server-only";

import type { Database } from "./types";

export function claimResult(
  db: Database,
  resultId: string,
  userId: string,
  userName: string,
): boolean {
  const result = db.results.find((item) => item.id === resultId);
  if (!result || result.userId || result.anonymous) return false;
  result.userId = userId;
  result.displayName = userName;
  return true;
}
