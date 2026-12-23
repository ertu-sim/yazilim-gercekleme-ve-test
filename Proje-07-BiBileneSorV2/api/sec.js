// server.py içindeki /api/sec ucunun Vercel karşılığı
module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ id: null });
  try {
    const veri = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const adaylar = veri.adaylar.slice(0, 10).map((a) => ({ id: String(a.id).slice(0, 40), soru: String(a.soru).slice(0, 200) }));
    if (!process.env.ANTHROPIC_API_KEY) return res.status(200).json({ id: null });
    const y = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      signal: AbortSignal.timeout(7000),
      body: JSON.stringify({ model: "claude-haiku-5-5", max_tokens: 50, messages: [{ role: "user",
        content: `Soru: ${String(veri.soru).slice(0, 300)}\nAdaylar: ${JSON.stringify(adaylar)}\nSadece en uygun adayın id değerini yaz.` }] }),
    });
    const metin = (await y.json()).content.map((b) => b.text || "").join("");
    res.status(200).json({ id: adaylar.find((a) => metin.includes(a.id))?.id ?? null });
  } catch {
    res.status(200).json({ id: null });
  }
};
