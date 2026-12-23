import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import handler from "./api/widget.js";
if (existsSync(".env")) process.loadEnvFile(".env");
createServer(async (req, res) => {
  try {
    if (req.url === "/api/widget") {
      let body = ""; for await (const c of req) body += c;
      req.body = JSON.parse(body);
      res.status = (c) => ((res.statusCode = c), res);
      res.json = (o) => { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(o)); };
      return await handler(req, res);
    }
    const name = req.url === "/" ? "index.html" : req.url.slice(1);
    if (!/^[\w-]+\.(html|js|css)$/.test(name)) throw new Error();
    res.setHeader("Content-Type", `${{ html: "text/html", js: "text/javascript", css: "text/css" }[name.split(".")[1]]}; charset=utf-8`);
    res.end(await readFile(`public/${name}`));
  } catch { res.statusCode = 404; res.end("Bulunamadı"); }
}).listen(3000, () => console.log("http://localhost:3000"));
