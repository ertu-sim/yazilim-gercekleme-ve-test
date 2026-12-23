# gpower-lite

"Kaç denek gerekir?" hesabı için tek motor, CLI, MCP sunucusu ve web arayüzü.

**Durum:** `public/engine.js` kamuya açık formüllerle yazılmış bir referanstır. Temiz oda teslimi değildir ve G*Power ile karşılaştırılmamıştır. Teslim için PROMPTS.md'deki ikinci oturumda yalnızca SPEC.md'den yeniden yazın.

```bash
npm install
npm test
node bin/cli.js --d 0.5 --power 0.8 --json
npm run compare   # vectors/vectors.csv dolduktan sonra
npm run dev
```

## MCP ve ajan

Claude Code: `claude mcp add gpower-lite -- node /tam/yol/gpower-lite/mcp/server.js`

Sonra ajana sorun: "Etki büyüklüğü 0.5, güç %80, iki grup için kaç hasta gerekir?"

## Vercel

Root Directory: `gpower-lite`, Framework Preset: Other. `vercel.json` çıktı klasörünü `public` yapar. MCP sunucusu yerelde çalışır, Vercel'de yayınlanmaz.
