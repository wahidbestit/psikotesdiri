import "server-only";

import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Database } from "./types";
import { createInitialDb } from "./seed";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

type LockBox = { tail: Promise<unknown> };
const globalStore = globalThis as typeof globalThis & { __pdDbLock?: LockBox };
const lock: LockBox = (globalStore.__pdDbLock ??= { tail: Promise.resolve() });

function withLock<T>(task: () => Promise<T>): Promise<T> {
  const run = lock.tail.then(task, task);
  lock.tail = run.catch(() => undefined);
  return run;
}

async function writeDb(db: Database): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  const temp = `${DB_FILE}.${process.pid}.tmp`;
  await writeFile(temp, JSON.stringify(db, null, 2), "utf8");
  await rename(temp, DB_FILE);
}

async function loadDb(): Promise<Database> {
  try {
    const raw = await readFile(DB_FILE, "utf8");
    return JSON.parse(raw) as Database;
  } catch {
    const seeded = createInitialDb();
    await writeDb(seeded);
    return seeded;
  }
}

export async function readDb(): Promise<Database> {
  return withLock(loadDb);
}

export async function mutateDb<T>(mutator: (db: Database) => T | Promise<T>): Promise<T> {
  return withLock(async () => {
    const db = await loadDb();
    const result = await mutator(db);
    await writeDb(db);
    return result;
  });
}

export function publicUser<T extends { passwordHash: string }>(user: T) {
  const { passwordHash: _passwordHash, ...rest } = user;
  return rest;
}
