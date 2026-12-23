import { BIZ, act, parse, type Args, type Biz, type Draft } from "../../../lib/agent";

async function gemini(text: string, biz: Biz, draft: Draft, today: string): Promise<Args> {
  const model = process.env.GEMINI_MODEL || "gemini-flash-latest";
  const str = { type: "STRING" };
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY! },
    signal: AbortSignal.timeout(8000),
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: `Türkçe randevu asistanısın. Bugün ${today}. Mesajdaki bilgileri randevu_islemi ile aktar. Söylenmeyen alanı boş bırak. Mevcut taslak: ${JSON.stringify(draft)}` }] },
      contents: [{ role: "user", parts: [{ text }] }],
      tools: [{ functionDeclarations: [{ name: "randevu_islemi", description: "Randevu bilgilerini işler", parameters: { type: "OBJECT", properties: {
        intent: { type: "STRING", enum: ["onay", "iptal", "bilgi"] },
        service: { type: "STRING", enum: biz.services.map((s) => s.name) },
        date: { ...str, description: "YYYY-MM-DD" }, time: { ...str, description: "HH:MM" },
        name: str, phone: str, m2: { type: "NUMBER" } } } }] }],
      toolConfig: { functionCallingConfig: { mode: "ANY" } },
    }),
  });
  if (!res.ok) throw new Error(`Gemini ${res.status}`);
  const data = await res.json();
  const call = data.candidates?.[0]?.content?.parts?.find((p: { functionCall?: unknown }) => p.functionCall);
  if (!call) throw new Error("Fonksiyon çağrısı yok");
  return call.functionCall.args ?? {};
}

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const biz = BIZ[b?.biz];
  if (!biz || typeof b.text !== "string" || !/^\d{4}-\d\d-\d\d$/.test(b.today)) return Response.json({ error: "Geçersiz istek" }, { status: 400 });
  const text = b.text.slice(0, 300), draft: Draft = b.draft ?? {};
  let mode = "demo", args: Args | null = null;
  if (process.env.GEMINI_API_KEY) {
    try { args = await gemini(text, biz, draft, b.today); mode = "gemini"; }
    catch (e) { console.error(e); }
  }
  args ??= parse(text, biz, draft, b.today);
  return Response.json({ ...act(args, biz, draft, Array.isArray(b.taken) ? b.taken : [], b.today), mode });
}
