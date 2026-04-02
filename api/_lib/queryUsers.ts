import type { VercelRequest } from "@vercel/node";

const SORT_ALLOWED = new Set([
  "lastName",
  "firstName",
  "middleName",
  "fullName",
  "dateOfBirth",
  "gender",
  "email",
  "phone",
  "address.city",
  "status",
]);

function toStr(v: string | string[] | undefined): string | undefined {
  if (v === undefined) return undefined;
  return Array.isArray(v) ? v[0] : v;
}

function getByPath(obj: Record<string, unknown>, key: string): unknown {
  const parts = key.split(".");
  let cur: unknown = obj;
  for (const p of parts) {
    if (cur === null || cur === undefined || typeof cur !== "object") return undefined;
    cur = (cur as Record<string, unknown>)[p];
  }
  return cur;
}

function compareValues(a: unknown, b: unknown): number {
  if (a === b) return 0;
  if (a == null) return -1;
  if (b == null) return 1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), "ru");
}

function parseSortKeys(_sort: string | undefined): string[] {
  if (!_sort) return [];
  const parts = _sort
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const out: string[] = [];
  for (const part of parts) {
    if (part === "fullName") {
      out.push("lastName", "firstName", "middleName");
    } else if (SORT_ALLOWED.has(part)) {
      out.push(part);
    } else {
      out.push("lastName");
    }
  }
  return out;
}

function parseOrders(_order: string | undefined, n: number): ("asc" | "desc")[] {
  if (!_order) return Array.from({ length: n }, () => "asc" as const);
  const tokens = _order
    .toLowerCase()
    .split(",")
    .map((s) => s.trim())
    .map((t) => (t === "desc" ? ("desc" as const) : ("asc" as const)));
  return Array.from({ length: n }, (_, i) => tokens[i] ?? tokens[tokens.length - 1] ?? "asc");
}

function sortUsers(
  users: Record<string, unknown>[],
  keys: string[],
  orders: ("asc" | "desc")[],
): Record<string, unknown>[] {
  if (keys.length === 0) return users;
  return [...users].sort((a, b) => {
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      const order = orders[i] ?? "asc";
      const av = getByPath(a, key);
      const bv = getByPath(b, key);
      const cmp = compareValues(av, bv);
      if (cmp !== 0) return order === "desc" ? -cmp : cmp;
    }
    return 0;
  });
}

function matchesSearch(user: Record<string, unknown>, needle: string): boolean {
  const blob = [
    user.lastName,
    user.firstName,
    user.middleName,
    user.email,
    user.phone,
  ]
    .map((x) => (x == null ? "" : String(x)))
    .join(" ")
    .toLowerCase();
  return blob.includes(needle.toLowerCase());
}

export function queryUsersList(
  allUsers: Record<string, unknown>[],
  req: VercelRequest,
): { data: Record<string, unknown>[]; total: number } {
  const q = req.query;
  let list = allUsers;

  const searchText = toStr(q.q) ?? toStr(q.search);
  if (searchText) {
    list = list.filter((u) => matchesSearch(u, searchText));
  }

  const gender = toStr(q.gender);
  if (gender) {
    list = list.filter((u) => String(u.gender) === gender);
  }

  const status = toStr(q.status);
  if (status) {
    list = list.filter((u) => String(u.status) === status);
  }

  const sortKeys = parseSortKeys(toStr(q._sort));
  const orders = parseOrders(toStr(q._order), sortKeys.length);
  list = sortUsers(list, sortKeys, orders);

  const page = Math.max(1, parseInt(toStr(q._page) ?? "1", 10) || 1);
  const limit = Math.min(200, Math.max(1, parseInt(toStr(q._limit) ?? "10", 10) || 10));
  const total = list.length;
  const start = (page - 1) * limit;
  const data = list.slice(start, start + limit);

  return { data, total };
}
