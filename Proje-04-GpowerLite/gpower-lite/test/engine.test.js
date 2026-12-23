import test from "node:test";
import assert from "node:assert";
import { sampleSize } from "../public/engine.js";
test("ders kitabı değerleri", () => {
  assert.equal(sampleSize({ d: 0.5, power: 0.8 }).total, 128);
  assert.equal(sampleSize({ d: 0.5, power: 0.95 }).total, 210);
});
test("geçersiz girdi reddedilir", () => assert.throws(() => sampleSize({ d: 0 })));
