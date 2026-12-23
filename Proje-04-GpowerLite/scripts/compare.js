import { readFileSync } from "node:fs";
import { sampleSize } from "../public/engine.js";
const [head, ...rows] = readFileSync("vectors/vectors.csv", "utf8").trim().split(/\r?\n/);
if (!rows.length) { console.log("vectors.csv boş: G*Power'dan aldığınız değerleri ekleyin."); process.exit(1); }
let ok = 0;
for (const row of rows) {
  const v = Object.fromEntries(head.split(",").map((k, i) => [k, Number(row.split(",")[i])]));
  let got = "hata";
  try { const r = sampleSize(v); got = `${r.n1},${r.n2}`; } catch {}
  if (got === `${v.expected_n1},${v.expected_n2}`) ok++; else console.log(`FARK ${row} -> ${got}`);
}
console.log(`${ok}/${rows.length} tam eşleşme (%${(100 * ok / rows.length).toFixed(1)}), kapı %90`);
process.exit(ok / rows.length >= 0.9 ? 0 : 1);
