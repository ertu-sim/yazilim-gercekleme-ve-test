import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { analyze } from "../src/analyze";
import { callLlm } from "../src/llm";

if (existsSync(".env")) process.loadEnvFile(".env");
const { LLM_PROVIDER: provider = "mock", LLM_API_KEY: key = "", LLM_MODEL: model = "" } = process.env;
const live = provider !== "mock";
const rows = ["| Belge | TP | FN | FP | Alıntı doğrulama |", "|---|---|---|---|---|"];
for (const c of JSON.parse(readFileSync("eval/cases.json", "utf8"))) {
  const file = `eval/cases/${c.id}.txt`;
  if (!existsSync(file) || !c.expected.length) { rows.push(`| ${c.name || c.id} | — | — | — | — |`); continue; }
  const r = await analyze({ text: readFileSync(file, "utf8"), references: [], removed: 0 }, live ? (t) => callLlm({ provider, key, model }, t) : undefined, `${provider} ${model}`);
  const got = new Set<string>(r.risky_clauses.map((x) => x.category)), want = new Set<string>(c.expected);
  const tp = [...got].filter((x) => want.has(x)).length;
  const llm = [...r.risky_clauses, ...r.unverified].filter((x) => x.source === "llm");
  const rate = llm.length ? `${llm.filter((x) => x.quote_verified).length}/${llm.length}` : "model alıntısı yok";
  rows.push(`| ${c.name || c.id} | ${tp} | ${want.size - tp} | ${got.size - tp} | ${rate} |`);
}
const out = `# Eval sonuçları\n\nMod: ${live ? `${provider} ${model}` : "mock (kural taraması)"}\n\n${rows.join("\n")}\n`;
writeFileSync("eval/RESULTS.md", out);
console.log(out);
