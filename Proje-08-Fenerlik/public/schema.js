// Kutu kataloğu: yapay zekâ yalnızca bu türlerden birini seçip alanlarını doldurabilir.
export const TYPES = { note: "Not", todo: "Yapılacaklar", countdown: "Geri sayım", link: "Bağlantılar", clock: "Saat", weather: "Hava", chart: "Grafik", habit: "Alışkanlık", counter: "Sayaç" };
const str = (v, max = 80) => { if (typeof v !== "string" || !v.trim()) throw new Error("Eksik metin alanı"); return v.trim().slice(0, max); };
const int = (v, min, max, def) => Number.isFinite(Number(v)) && v !== null && v !== "" ? Math.min(max, Math.max(min, Math.round(Number(v)))) : def;
const list = (v, fn) => { if (!Array.isArray(v)) throw new Error("Liste bekleniyordu"); return v.slice(0, 12).map(fn); };
const date = (v) => { const s = str(v, 25); if (!/^\d{4}-\d\d-\d\d(T\d\d:\d\d(:\d\d)?)?$/.test(s) || Number.isNaN(Date.parse(s))) throw new Error("Geçersiz tarih"); return s.length === 10 ? `${s}T09:00` : s; };
const url = (v) => { const u = new URL(str(v, 300)); if (!/^https?:$/.test(u.protocol)) throw new Error("Güvensiz bağlantı"); return u.href; };

export function validate(raw) {
  if (!raw || !Object.hasOwn(TYPES, raw.type)) throw new Error("Bilinmeyen kutu türü");
  const b = { type: raw.type, title: str(raw.title, 60), w: int(raw.w, 1, 4, 2), h: int(raw.h, 1, 4, 1), color: ["amber", "rose", "mint", "sky"].includes(raw.color) ? raw.color : "amber" };
  if (b.type === "note") b.text = str(raw.text, 600);
  if (b.type === "todo") b.items = list(raw.items ?? [], (i) => ({ text: str(i?.text ?? i), done: i?.done === true }));
  if (b.type === "countdown") { b.target = date(raw.target); b.progress = raw.progress === true; if (raw.start) b.start = date(raw.start); }
  if (b.type === "link") b.links = list(raw.links, (l) => ({ label: str(l.label, 40), url: url(l.url) }));
  if (b.type === "weather") b.city = str(raw.city, 40);
  if (b.type === "chart") b.points = list(raw.points, (p) => ({ label: str(p.label, 12), value: int(p.value, 0, 1e6, 0) }));
  if (b.type === "habit") b.days = Array.from({ length: 7 }, (_, i) => raw.days?.[i] === true);
  if (b.type === "counter") { b.value = int(raw.value, 0, 1e6, 0); b.goal = int(raw.goal, 1, 1e6, 8); }
  return b;
}
