import test from "node:test";
import assert from "node:assert";
import { readFileSync } from "node:fs";
import { validate } from "../public/schema.js";
import { localIntent } from "../public/intent.js";
import { settle, freeSpot } from "../public/layout.js";
const golden = JSON.parse(readFileSync(new URL("golden.json", import.meta.url)));
const now = new Date(2026, 11, 23, 10);
for (const g of golden) test(`golden: ${g.text}`, () => assert.equal(validate(localIntent(g.text, null, now)).type, g.type));
test("bozuk ve tehlikeli çıktı reddedilir", () => {
  assert.throws(() => validate({ type: "script", title: "x" }));
  assert.throws(() => validate({ type: "link", title: "x", links: [{ label: "x", url: "javascript:alert(1)" }] }));
  assert.throws(() => validate({ type: "countdown", title: "x", target: "yarın" }));
});
test("iyileştirme diğer alanları korur", () => {
  const a = validate(localIntent(golden[0].text, null, now));
  const b = validate(localIntent("ilerleme çubuğu ekle", a, now));
  assert.equal(b.progress, true); assert.equal(b.target, a.target);
});
test("kutular çakışmaz", () => {
  const a = { x: 0, y: 0, w: 2, h: 1 }, b = { x: 2, y: 0, w: 2, h: 1 };
  settle([a, b], Object.assign(b, { x: 0 }));
  assert.equal(a.y, 1);
  assert.deepEqual(freeSpot([a, b], 2, 1), { x: 2, y: 0 });
});
