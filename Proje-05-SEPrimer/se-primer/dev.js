// Yerel sunucu: public/ dosyaları ve /api/tutor
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { tutor } from "./lib/tutor.js";
if (existsSync(".env")) process.loadEnvFile(".env");
const TYPES = { html: "text/html", js: "text/javascript", css: "text/css" };
createServer(async (req, res) => {
  try {
    if (req.url === "/api/tutor") {
      let body = ""; for await (const c of req) body += c;
      const { id, message } = JSON.parse(body);
      return res.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(await tutor(id, message)));
    }
    const name = req.url === "/" ? "index.html" : req.url.slice(1);
    if (!/^[\w-]+\.(html|js|css)$/.test(name)) throw new Error();
    res.writeHead(200, { "Content-Type": `${TYPES[name.split(".")[1]]}; charset=utf-8` }).end(await readFile(`public/${name}`));
  } catch { res.writeHead(404).end("Bulunamadı"); }
}).listen(3000, () => console.log("http://localhost:3000"));
