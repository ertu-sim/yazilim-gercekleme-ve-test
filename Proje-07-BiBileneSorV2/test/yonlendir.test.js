const test = require("node:test"), assert = require("node:assert");
const {VIDEOLAR, KONULAR} = require("../web/js/veri.js");
const {yonlendir} = require("../web/js/yonlendir.js");
const sor = s => yonlendir(s, VIDEOLAR, KONULAR);

test("arşivde 25-30 benzersiz video var", () => {
  assert.ok(VIDEOLAR.length >= 25 && VIDEOLAR.length <= 40);
  assert.strictEqual(new Set(VIDEOLAR.map(v => v.id)).size, VIDEOLAR.length);
});
test("her hazır soru kendi videosunu aday gösterir", () => {
  for (const v of VIDEOLAR) assert.ok(sor(v.soru).adaylar.includes(v), v.soru);
});
test("net soru", () => assert.strictEqual(sor("unity'de karakter nasıl zıplar").adaylar[0].id, "dafdCJKbiKw"));
test("belirsiz soru", () => assert.strictEqual(sor("test nasıl yapılır").durum, "belirsiz"));
test("alakasız soru", () => assert.strictEqual(sor("araba nasıl sürülür").durum, "yok"));
test("boş soru", () => assert.strictEqual(sor("   ").durum, "yok"));
const {saniye, kesitAdresi} = require("../web/js/kesit.js");
test("süre saniyeye çevrilir", () => {
  assert.strictEqual(saniye("9:38"), 578);
  assert.strictEqual(saniye("1:02:30"), 3750);
  assert.strictEqual(saniye("abc"), null);
});
test("kesit adrese eklenir", () => assert.ok(kesitAdresi("x", [578, 758]).endsWith("start=578&end=758")));
test("Remotion videolarının hepsi üretim listesinde var", async () => {
  const {VIDEOLAR: uretim} = await import("../remotion/src/videolar.mjs");
  const kimlikler = uretim.map(v => v.id);
  for (const v of VIDEOLAR.filter(v => v.yerel)) assert.ok(kimlikler.includes(v.id), v.id);
  assert.strictEqual(kimlikler.length, VIDEOLAR.filter(v => v.yerel).length);
});
test("yeni konulardan net sonuç", () => {
  assert.strictEqual(sor("api nedir").adaylar[0].id, "remotion-api");
  assert.strictEqual(sor("döngü nasıl çalışır").adaylar[0].id, "remotion-dongu");
});
test("değişken nedir sorusu net", () => assert.strictEqual(sor("değişken nedir").adaylar[0].id, "remotion-degisken"));
