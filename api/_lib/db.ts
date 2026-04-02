import { readFileSync } from "fs";
import path from "path";

type DbFile = {
  users: Record<string, unknown>[];
  stats: Record<string, unknown>;
};

let cache: { users: Record<string, unknown>[]; stats: Record<string, unknown> } | null =
  null;

export function getDb(): {
  users: Record<string, unknown>[];
  stats: Record<string, unknown>;
} {
  if (!cache) {
    const dbPath = path.join(process.cwd(), "server", "db.json");
    const parsed = JSON.parse(readFileSync(dbPath, "utf-8")) as DbFile;
    cache = {
      users: parsed.users.map((u) => structuredClone(u)),
      stats: structuredClone(parsed.stats),
    };
  }
  return cache;
}

export function getUserById(id: number): Record<string, unknown> | undefined {
  return getDb().users.find((u) => Number(u.id) === id);
}

export function updateUserInMemory(
  id: number,
  patch: Record<string, unknown>,
): Record<string, unknown> | null {
  const db = getDb();
  const index = db.users.findIndex((u) => Number(u.id) === id);
  if (index === -1) return null;
  const current = db.users[index] as Record<string, unknown>;
  const merged = mergeUserRecord(current, patch);
  db.users[index] = merged;
  return merged;
}

function mergeUserRecord(
  base: Record<string, unknown>,
  patch: Record<string, unknown>,
): Record<string, unknown> {
  const next: Record<string, unknown> = { ...base, ...patch };
  if (patch.address && base.address && typeof patch.address === "object") {
    next.address = {
      ...(base.address as Record<string, unknown>),
      ...(patch.address as Record<string, unknown>),
    };
  }
  if (
    patch.registrationAddress &&
    base.registrationAddress &&
    typeof patch.registrationAddress === "object"
  ) {
    next.registrationAddress = {
      ...(base.registrationAddress as Record<string, unknown>),
      ...(patch.registrationAddress as Record<string, unknown>),
    };
  }
  if (patch.passport && base.passport && typeof patch.passport === "object") {
    next.passport = {
      ...(base.passport as Record<string, unknown>),
      ...(patch.passport as Record<string, unknown>),
    };
  }
  if (!("family" in patch)) next.family = base.family;
  if (!("education" in patch)) next.education = base.education;
  if (!("work" in patch)) next.work = base.work;
  return next;
}
