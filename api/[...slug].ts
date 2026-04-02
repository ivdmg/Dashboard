import type { VercelRequest, VercelResponse } from "@vercel/node";
import { getDb, getUserById, updateUserInMemory } from "./_lib/db";
import { queryUsersList } from "./_lib/queryUsers";

function slugParts(req: VercelRequest): string[] {
  const raw = req.query.slug;
  if (raw === undefined) return [];
  return Array.isArray(raw) ? raw.map(String) : [String(raw)];
}

export default function handler(req: VercelRequest, res: VercelResponse) {
  const parts = slugParts(req);

  if (parts.length === 1 && parts[0] === "stats" && req.method === "GET") {
    return res.status(200).json(getDb().stats);
  }

  if (parts.length === 1 && parts[0] === "users" && req.method === "GET") {
    const { data, total } = queryUsersList(getDb().users, req);
    res.setHeader("X-Total-Count", String(total));
    res.setHeader("Access-Control-Expose-Headers", "X-Total-Count");
    return res.status(200).json(data);
  }

  if (parts.length === 2 && parts[0] === "users") {
    const id = Number(parts[1]);
    if (!Number.isFinite(id)) {
      return res.status(400).json({ message: "Invalid id" });
    }
    if (req.method === "GET") {
      const user = getUserById(id);
      if (!user) return res.status(404).json({ message: "Not found" });
      return res.status(200).json(user);
    }
    if (req.method === "PATCH") {
      const body =
        typeof req.body === "object" && req.body !== null
          ? (req.body as Record<string, unknown>)
          : {};
      const updated = updateUserInMemory(id, body);
      if (!updated) return res.status(404).json({ message: "Not found" });
      return res.status(200).json(updated);
    }
    res.setHeader("Allow", "GET, PATCH");
    return res.status(405).end();
  }

  return res.status(404).json({ message: "Not found" });
}
