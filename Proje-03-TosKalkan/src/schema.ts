import { z } from "zod";
export const CATEGORIES = ["Veri Paylaşımı", "Otomatik Yenileme", "Tek Taraflı Değişiklik", "Sorumluluk Reddi", "Hesap Feshi", "Tahkim/Yetki", "Diğer"] as const;
const severity = z.enum(["low", "medium", "high"]);
export const LlmClause = z.object({
  category: z.enum(CATEGORIES), severity,
  plain_turkish_explanation: z.string().min(1).max(600),
  exact_quote: z.string().min(1).max(600),
  actionable_warning: z.string().min(1).max(400),
}).strict();
export const LlmOutput = z.object({ risky_clauses: z.array(LlmClause).max(30) });
export const Clause = LlmClause.extend({ quote_verified: z.boolean(), source: z.enum(["llm", "kural"]) });
export const Report = z.object({
  overall_risk_score: z.number().min(0).max(100),
  risk_level: z.enum(["low", "medium", "high", "uncertain"]),
  risky_clauses: z.array(Clause),
  unverified: z.array(Clause),
  confidence_notes: z.array(z.string()),
  mode: z.string(),
});
export type LlmClauseT = z.infer<typeof LlmClause>;
export type ClauseT = z.infer<typeof Clause>;
export type ReportT = z.infer<typeof Report>;
