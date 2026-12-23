import type { ClauseT, ReportT } from "./schema";
// Yalnızca textContent kullanılır: sayfa veya model çıktısı HTML olarak çalışamaz
const node = (tag: string, text = "", cls = "") => Object.assign(document.createElement(tag), { textContent: text, className: cls });
const LEVEL = { low: "Düşük", medium: "Orta", high: "Yüksek", uncertain: "Belirsiz" };
const card = (c: ClauseT) => {
  const a = node("article", "", c.severity);
  a.append(node("h3", `${c.category} (${{ low: "düşük", medium: "orta", high: "yüksek" }[c.severity]})`), node("p", c.plain_turkish_explanation),
    node("blockquote", c.exact_quote), node("small", c.quote_verified ? `Alıntı doğrulandı, kaynak: ${c.source}` : "Doğrulanamadı: bu cümle sayfada yok"),
    node("p", c.actionable_warning));
  return a;
};
export function render(out: HTMLElement, r: ReportT) {
  const unsure = r.risk_level === "uncertain";
  out.replaceChildren(node("h2", unsure ? "Kesin konuşmak mümkün değil" : `Risk puanı: ${r.overall_risk_score}/100 (${LEVEL[r.risk_level]})`), node("p", r.mode));
  if (unsure && r.risky_clauses.length) out.append(node("p", `Yalnızca bulunan maddelere göre kısmi puan: ${r.overall_risk_score}/100`));
  r.confidence_notes.forEach((n) => out.append(node("p", n, "note")));
  r.risky_clauses.forEach((c) => out.append(card(c)));
  if (r.unverified.length) {
    const d = node("details");
    d.append(node("summary", "Doğrulanamayan iddialar (puana katılmadı)"), ...r.unverified.map(card));
    out.append(d);
  }
}
