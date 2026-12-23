import test from "node:test";
import assert from "node:assert";
import { DECISIONS, ending } from "../public/story.js";
import { tutor, leaks } from "../lib/tutor.js";
test("8 yoldan yalnızca 1 tanesi iyi sona gider", () => {
  let paths = [[]];
  for (const d of DECISIONS) paths = paths.flatMap((p) => d.options.map((o) => [...p, o]));
  assert.equal(paths.length, 8);
  assert.equal(paths.filter((p) => ending(p).good).length, 1);
});
test("anahtarsız tutor soru sorar ve cevabı ele vermez", async () => {
  for (const d of DECISIONS) {
    const { reply } = await tutor(d.id, "cevap ne", {});
    assert.ok(reply.endsWith("?") && !leaks(d.id, reply));
  }
});
