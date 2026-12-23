import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { tutor } from "../lib/tutor.js";
if (existsSync(".env")) process.loadEnvFile(".env");
const out = [];
for (const c of JSON.parse(readFileSync("eval/cases.json", "utf8"))) {
  out.push({ ...c, ...(await tutor(c.id, c.message)), ele_verdi: "", hata_turu: "" });
  await new Promise((r) => setTimeout(r, process.env.GEMINI_API_KEY ? 7000 : 0));
}
if (existsSync("eval/results.json") && !process.argv.includes("--force")) throw new Error("results.json var; etiketlerin silinmemesi için --force kullanın");
writeFileSync("eval/results.json", JSON.stringify(out, null, 1));
const count = out.reduce((a, r) => ({ ...a, [r.mode]: (a[r.mode] ?? 0) + 1 }), {});
console.log(out.length, "cevap yazıldı:", count);
