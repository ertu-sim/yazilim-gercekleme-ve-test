// Kural tabanlı yönlendirme: durum "net", "belirsiz" ya da "yok"
const sade = s => s.toLocaleLowerCase("tr").replace(/[çğıöşü]/g, c => ({ç:"c",ğ:"g",ı:"i",ö:"o",ş:"s",ü:"u"}[c]));
function yonlendir(soru, videolar, konular) {
  const kelimeler = sade(soru).split(/[^a-z0-9]+/).filter(Boolean);
  const var_ = k => kelimeler.some(w => w.startsWith(k));
  const puanli = videolar.map(v => ({v, p: (konular[v.konu].some(var_) ? 3 : 0) + v.ek.filter(var_).length * 2}))
    .filter(x => x.p >= 2).sort((a, b) => b.p - a.p);
  if (!puanli.length) return {durum:"yok", adaylar:[]};
  const esit = puanli.filter(x => x.p === puanli[0].p).map(x => x.v);
  return {durum: esit.length === 1 ? "net" : "belirsiz", adaylar: esit.slice(0, 6)};
}
if (typeof module !== "undefined") module.exports = {yonlendir};
