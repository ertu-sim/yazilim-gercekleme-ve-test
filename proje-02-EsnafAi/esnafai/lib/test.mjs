import assert from "node:assert";
import { BIZ, act, parse } from "./agent.ts";

const today = "2026-12-23";
for (const [key, lines] of Object.entries({
  dis: ["Dişim ağrıyor, yarın saat 14 için randevu istiyorum", "Adım Ayşe", "Evet onaylıyorum"],
  oto: ["Fren balatası ne kadar?", "Cuma saat 10", "Mehmet Yılmaz", "evet"],
  berber: ["Bugün saat 17 buçukta saç sakal olur mu", "Ali", "tamam"],
  hali: ["20 metrekare halım var, yarın saat 11 gelin", "Zeynep", "evet"],
})) {
  let draft = {}, last;
  for (const line of lines) {
    last = act(parse(line, BIZ[key], draft, today), BIZ[key], draft, [], today);
    draft = last.draft;
  }
  assert.ok(last.booking, `${key}: ${last.reply}`);
  console.log(key, last.booking.service, last.booking.date, last.booking.time, last.booking.price);
}
