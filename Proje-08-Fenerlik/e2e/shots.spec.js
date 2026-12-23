import { test, expect } from "@playwright/test";
test("boş tuval, dört kutu, reddetme ve kalıcılık", async ({ page }) => {
  await page.route("**/api/widget", (r) => r.fulfill({ status: 503, json: { error: "test" } }));
  await page.goto("/");
  await page.getByLabel("Kullanıcı adı").fill("demo");
  await page.getByLabel("Parola").fill("demo1234");
  await page.getByRole("button", { name: "Giriş yap veya hesap aç" }).click();
  await expect(page.locator(".canvas .box")).toHaveCount(0);
  await page.screenshot({ path: "docs/bos-tuval.png" });
  const wish = async (text, answer) => {
    await page.getByLabel("Dileğin").fill(text);
    await page.getByRole("button", { name: "Yak", exact: true }).click();
    await page.getByRole("button", { name: answer }).click();
  };
  await wish("saat göster", "Hayır");
  await expect(page.locator(".canvas .box")).toHaveCount(0);
  for (const t of ["15 Ocak final sınavıma geri sayım", "Bugün yapılacaklar: rapor, spor", "8 bardak su", "grafik: Pzt 2, Sal 4, Çar 3"]) await wish(t, "Evet, as");
  await page.reload();
  await expect(page.locator(".canvas .box")).toHaveCount(4);
  await page.screenshot({ path: "docs/dolu-tuval.png" });
});
