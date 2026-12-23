import path from "node:path";
import fs from "node:fs";
import {bundle} from "@remotion/bundler";
import {renderMedia, selectComposition} from "@remotion/renderer";
import {VIDEOLAR} from "./src/videolar.mjs";

const cikis = path.resolve("../web/videos");
fs.mkdirSync(cikis, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve("src/index.jsx")});
for (const v of VIDEOLAR) {
  const composition = await selectComposition({serveUrl, id: v.id, inputProps: v});
  await renderMedia({composition, serveUrl, codec: "h264", inputProps: v, outputLocation: path.join(cikis, v.id + ".mp4")});
  console.log("Hazır:", v.id + ".mp4");
}
