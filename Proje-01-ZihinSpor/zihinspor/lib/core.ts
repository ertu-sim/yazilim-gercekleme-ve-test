export const GAMES = [
  { slug: "isik", name: "Işık Sırası", area: "Hafıza", how: "Yanan kareleri aynı sırayla işaretle. Üç hata hakkın var." },
  { slug: "renk", name: "Renk mi Kelime mi", area: "Esneklik", how: "Kurala bak: yazının rengini ya da anlamını seç. Renk ayırt etmekte zorlanıyorsan bu oyunu atlayabilirsin." },
  { slug: "eslesme", name: "Hızlı Eşleştir", area: "Hız", how: "Bu şekil bir öncekiyle aynı mı? İlk şekli aklında tut." },
  { slug: "farkli", name: "Farklı Olanı Bul", area: "Dikkat", how: "Diğerlerinden farklı olan öğeyi seç." },
  { slug: "islem", name: "İşlem Yağmuru", area: "Matematik", how: "Damla yere düşmeden doğru sonucu seç." },
];
export type Result = { game: string; score: number; accuracy: number; at: string };
export type Q = { prompt: string; color?: string; options: string[]; answer: number; key?: string };

export const nextLevel = (level: number, streak: number, ok: boolean) =>
  ok ? (streak % 3 === 0 ? Math.min(level + 1, 10) : level) : Math.max(level - 1, 1);

const rnd = (n: number) => Math.floor(Math.random() * n);
const COLORS = [["Mavi", "#1668c7"], ["Turuncu", "#b85c00"], ["Siyah", "#14202b"], ["Mor", "#8a2fa8"]];
const SHAPES = ["●", "■", "▲", "◆", "★", "✚"];
const PAIRS = [["🍎", "🍅"], ["O", "Q"], ["E", "F"], ["b", "d"], ["6", "9"]];

export function question(game: string, level: number, prev = ""): Q {
  if (game === "renk") {
    const word = rnd(4), ink = rnd(4), byInk = level < 3 || rnd(2) === 0;
    return { prompt: COLORS[word][0], color: COLORS[ink][1], key: byInk ? "Yazının RENGİ ne?" : "Kelime ne DİYOR?",
      options: COLORS.map((c) => c[0]), answer: byInk ? ink : word };
  }
  if (game === "eslesme") {
    const pool = SHAPES.slice(0, Math.min(3 + Math.floor(level / 3), 6));
    const shape = prev && Math.random() < 0.5 ? prev : pool[rnd(pool.length)];
    return { prompt: shape, options: ["Farklı", "Aynı"], answer: shape === prev ? 1 : 0 };
  }
  if (game === "farkli") {
    const [a, b] = PAIRS[rnd(PAIRS.length)], n = Math.min(4 + level * 2, 24), odd = rnd(n);
    return { prompt: "", options: Array.from({ length: n }, (_, i) => (i === odd ? b : a)), answer: odd };
  }
  const max = 5 + level * 4, op = level < 3 ? "+" : ["+", "−", "×"][rnd(level < 6 ? 2 : 3)];
  let a = 1 + rnd(max), b = 1 + rnd(op === "×" ? 9 : max);
  if (op === "−" && b > a) [a, b] = [b, a];
  const right = op === "+" ? a + b : op === "−" ? a - b : a * b;
  const set = new Set([right]);
  while (set.size < 4) set.add(Math.max(0, right + rnd(11) - 5));
  const opts = [...set].sort((x, y) => x - y);
  return { prompt: `${a} ${op} ${b}`, options: opts.map(String), answer: opts.indexOf(right) };
}

const KEY = "zihinspor.v1";
export function load(): Result[] {
  try { const d = JSON.parse(localStorage.getItem(KEY) ?? "[]"); return Array.isArray(d) ? d : []; } catch { return []; }
}
export function save(r: Result) {
  try { localStorage.setItem(KEY, JSON.stringify([...load(), r])); return true; } catch { return false; }
}
export const clear = () => localStorage.removeItem(KEY);
export const day = (d: Date) => d.toLocaleDateString("sv-SE");
export function streak(results: Result[], now = new Date()) {
  const days = new Set(results.map((r) => day(new Date(r.at))));
  const d = new Date(now);
  if (!days.has(day(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(day(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
