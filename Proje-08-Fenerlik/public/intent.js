// Yapay zekâya ulaşılamazsa devreye giren kural tabanlı niyet çözümleyici
const MONTHS = ["ocak", "şubat", "mart", "nisan", "mayıs", "haziran", "temmuz", "ağustos", "eylül", "ekim", "kasım", "aralık"];
const pad = (n) => String(n).padStart(2, "0");
const local = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
function findDate(t, now) {
  const iso = t.match(/\d{4}-\d\d-\d\d/); if (iso) return `${iso[0]}T09:00`;
  const m = t.match(new RegExp(`(\\d{1,2})\\s+(${MONTHS.join("|")})`));
  const d = new Date(now); d.setHours(9, 0, 0, 0);
  if (m) { d.setMonth(MONTHS.indexOf(m[2]), Number(m[1])); if (d <= now) d.setFullYear(d.getFullYear() + 1); return local(d); }
  const g = t.match(/(\d+)\s*gün/); if (g) { d.setDate(d.getDate() + Number(g[1])); return local(d); }
  return null;
}
export function localIntent(text, current, now = new Date()) {
  const t = text.toLocaleLowerCase("tr");
  const has = (...w) => w.some((x) => t.includes(x));
  const after = text.includes(":") ? text.slice(text.indexOf(":") + 1) : "";
  const items = after.split(",").map((s) => s.trim()).filter(Boolean);
  if (current) {
    const b = structuredClone(current);
    const color = { sarı: "amber", pembe: "rose", yeşil: "mint", mavi: "sky" };
    const c = Object.keys(color).find((k) => t.includes(k));
    if (c) b.color = color[c];
    else if (has("ilerleme") && b.type === "countdown") b.progress = true;
    else if (has("büyüt")) { b.w++; b.h++; }
    else if (has("küçült")) { b.w--; b.h--; }
    else if (has("başlık") && after.trim()) b.title = after.trim();
    else if (has("ekle") && b.type === "todo" && items.length) b.items.push(...items.map((x) => ({ text: x, done: false })));
    else if (b.type === "countdown" && findDate(t, now)) b.target = findDate(t, now);
    else throw new Error("Yapay zekâ olmadan bu değişikliği anlayamadım. Örnek: “pembe yap”, “büyüt”, “ilerleme çubuğu ekle”.");
    return b;
  }
  if (has("geri say", "kaç gün", "sınav")) {
    const target = findDate(t, now);
    if (!target) throw new Error("Tarihi de yazar mısın? Örnek: “15 Ocak final sınavıma geri sayım”.");
    return { type: "countdown", title: has("final") ? "Final sınavı" : "Geri sayım", target, start: local(now), progress: has("ilerleme"), w: 2, h: 1, color: "rose" };
  }
  if (has("hava")) {
    const city = text.replace(/hava\s*durumu|hava|için|göster|koy|ekle/gi, "").replace(/['’]\S*/g, "").trim();
    return { type: "weather", title: "Hava durumu", city: city || "İstanbul", w: 2, h: 1, color: "sky" };
  }
  if (has("yapılacak", "görev", "liste", "todo")) return { type: "todo", title: has("bugün") ? "Bugün yapılacaklar" : "Yapılacaklar", items, w: 2, h: 2, color: "mint" };
  if (has("alışkanlık", "seri", "her gün")) return { type: "habit", title: after.trim() || "Günlük alışkanlık", w: 2, h: 1, color: "mint" };
  if (has("bardak", "sayaç", "su iç")) return { type: "counter", title: has("su", "bardak") ? "Su takibi" : "Sayaç", goal: Number(t.match(/\d+/)?.[0] ?? 8), w: 1, h: 1, color: "sky" };
  if (has("grafik")) {
    const points = items.map((x) => x.match(/^(.+?)\s+(\d+)$/)).filter(Boolean).map((m) => ({ label: m[1], value: Number(m[2]) }));
    if (!points.length) throw new Error("Örnek: “grafik: Pzt 2, Sal 4, Çar 3”.");
    return { type: "chart", title: "Grafik", points, w: 2, h: 2, color: "amber" };
  }
  const link = text.match(/https?:\/\/\S+/);
  if (link) return { type: "link", title: "Bağlantılarım", links: [{ label: new URL(link[0]).hostname, url: link[0] }], w: 2, h: 1, color: "sky" };
  if (has("saat")) return { type: "clock", title: "Saat", w: 2, h: 1, color: "amber" };
  if (has("not")) return { type: "note", title: "Not", text: after.trim() || text, w: 2, h: 1, color: "amber" };
  throw new Error("Bunu bir kutuya çeviremedim. Geri sayım, yapılacaklar, hava, saat, not, grafik, sayaç, alışkanlık veya bağlantı isteyebilirsin.");
}
