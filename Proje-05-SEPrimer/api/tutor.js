import { tutor } from "../lib/tutor.js";
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST kullanın" });
  try { res.status(200).json(await tutor(req.body?.id, req.body?.message ?? "")); }
  catch { res.status(400).json({ error: "Geçersiz istek" }); }
}
