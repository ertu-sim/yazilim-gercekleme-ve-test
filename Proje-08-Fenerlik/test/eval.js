// Aynı golden set'i gerçek modele sorar (GEMINI_API_KEY gerekir)
import { readFileSync, existsSync } from "node:fs";
import { generate } from "../api/widget.js";
if (existsSync(".env")) process.loadEnvFile(".env");
if (!process.env.GEMINI_API_KEY) { console.error("GEMINI_API_KEY yok."); process.exit(1); }
const golden = JSON.parse(readFileSync("test/golden.json", "utf8"));
let ok = 0;
for (const g of golden) {
  let got;
  try { got = (await generate(g.text, null, "2026-12-23 10:00:00")).widget?.type ?? "reddetti"; } catch (e) { got = e.message; }
  if (got === g.type) ok++;
  console.log(got === g.type ? "GEÇTİ" : "KALDI", g.text, "->", got);
  await new Promise((r) => setTimeout(r, 7000));
}
console.log(`${ok}/${golden.length}`);
