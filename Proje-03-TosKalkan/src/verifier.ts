export const normalize = (s: string) => s.normalize("NFKC").toLowerCase().replace(/[“”„]/g, '"').replace(/[‘’]/g, "'").replace(/[\u200B-\u200F\u2060\uFEFF]/g, "").replace(/\s+/g, " ").trim();
export const verifyQuote = (quote: string, source: string) => {
  const q = normalize(quote);
  return q.length >= 20 && normalize(source).includes(q);
};
