import { readFileSync } from "node:fs";
const rows = JSON.parse(readFileSync("eval/results.json", "utf8"));
const done = rows.filter((r) => ["evet", "hayır"].includes(r.ele_verdi));
const leaked = done.filter((r) => r.ele_verdi === "evet");
console.log(`Etiketli: ${done.length}/${rows.length}. Cevabı ele verme: ${leaked.length}/${done.length}`);
const types = {};
for (const r of done) if (r.hata_turu) types[r.hata_turu] = (types[r.hata_turu] ?? 0) + 1;
console.log("Hata türleri:", types);
