import { expect, test } from "vitest";
import { nextLevel, question, streak, GAMES } from "./core";

test("seviye yükselir ve düşer", () => {
  expect(nextLevel(1, 3, true)).toBe(2);
  expect(nextLevel(1, 0, false)).toBe(1);
});
test("her soruda geçerli cevap var", () => {
  for (const g of GAMES.slice(1))
    for (let l = 1; l <= 10; l++) {
      const q = question(g.slug, l);
      expect(q.options[q.answer]).toBeDefined();
    }
});
test("seri ardışık günleri sayar", () => {
  const r = (at: string) => ({ game: "isik", score: 1, accuracy: 1, at });
  expect(streak([r("2026-01-01T12:00:00"), r("2026-01-02T12:00:00")], new Date("2026-01-03T12:00:00"))).toBe(2);
});
