#!/usr/bin/env node
import { parseArgs } from "node:util";
import { sampleSize } from "../public/engine.js";
const keys = ["d", "alpha", "power", "tails", "ratio"];
try {
  const { values } = parseArgs({ options: { ...Object.fromEntries(keys.map((k) => [k, { type: "string" }])), json: { type: "boolean" } } });
  const { json, ...input } = values;
  const r = sampleSize(input);
  console.log(json ? JSON.stringify(r) : Object.entries(r).map(([k, v]) => `${k}: ${v}`).join("\n"));
} catch (e) {
  console.error(`Hata: ${e.message}\nÖrnek: node bin/cli.js --d 0.5 --alpha 0.05 --power 0.8 --tails 2`);
  process.exit(1);
}
