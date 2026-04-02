import type { VercelRequest, VercelResponse } from "@vercel/node";
import { getUserById, updateUserInMemory } from "../_lib/db";

export default function handler(req: VercelRequest, res: VercelResponse) {
  const raw = req.query.id;
  const idStr = Array.isArray(raw) ? raw[0] : raw;
  const id = Number(idStr);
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
