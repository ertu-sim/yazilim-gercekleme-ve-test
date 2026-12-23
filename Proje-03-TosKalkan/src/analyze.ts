import type { Page } from "./extract";
import { LlmOutput, Report, type ClauseT, type LlmClauseT, type ReportT } from "./schema";
import { verifyQuote } from "./verifier";
import { scan } from "./rules";

export const LIMIT = 60000;
export type Llm = (text: string) => Promise<unknown>;

export async function analyze(page: Page, llm?: Llm, mode = "Mock (kural taraması, LLM değil)"): Promise<ReportT> {
  const text = page.text.slice(0, LIMIT), notes: string[] = [];
  let found: LlmClauseT[] = [], failed = false;
  if (llm) {
    try { found = LlmOutput.parse(await llm(text)).risky_clauses; }
    catch (e) { failed = true; notes.push(`LLM yanıtı alınamadı veya şemaya uymadı: ${(e as Error).message.slice(0, 120)}`); }
  }
  const all: ClauseT[] = found.map((c) => ({ ...c, source: "llm" as const, quote_verified: verifyQuote(c.exact_quote, text) }));
  const verified = all.filter((c) => c.quote_verified), unverified = all.filter((c) => !c.quote_verified);
  // Güvenlik ağı: model susturulsa bile kuralların bulduğu kategoriler rapora girer
  for (const c of scan(text))
    if (!verified.some((v) => v.category === c.category) && verifyQuote(c.exact_quote, text))
      verified.push({ ...c, source: "kural", quote_verified: true });
  // Puanı model değil kod hesaplar
  const score = Math.min(100, verified.reduce((s, c) => s + { high: 25, medium: 12, low: 5 }[c.severity], 0));
  const doubts: string[] = [];
  if (text.length < 600) doubts.push("Metin çok kısa; tam sözleşme olmayabilir.");
  if (page.text.length > LIMIT) doubts.push("Metin uzun olduğu için yalnızca ilk bölümü incelendi.");
  if (/(see|refer to|governed by|set out in).{0,60}(policy|terms|agreement)|(politika|koşullar|sözleşme)(sı|ları|si|leri)?(na|ne|nda|nde) (bakınız|belirtil|yer al|tabi)|6698 sayılı/i.test(text))
    doubts.push(`Metin başka belgelere atıf yapıyor${page.references.length ? `: ${page.references.join(", ")}` : ""}.`);
  if (unverified.length) doubts.push(`${unverified.length} iddianın alıntısı sayfada bulunamadı.`);
  if (!verified.length) doubts.push("Doğrulanmış riskli madde bulunamadı. Bu, metnin güvenli olduğunu göstermez.");
  if (page.removed) notes.push(`${page.removed} gizli veya görünmez parça analiz dışı bırakıldı.`);
  const uncertain = failed || doubts.length > 0;
  return Report.parse({
    overall_risk_score: score,
    risk_level: uncertain ? "uncertain" : score >= 60 ? "high" : score >= 25 ? "medium" : "low",
    risky_clauses: verified, unverified, confidence_notes: [...doubts, ...notes],
    mode: failed ? "LLM başarısız, yalnızca kural taraması" : mode,
  });
}
