# Fenerlik

Boş bir gece göğüyle başlayan, dileklerinle dolan kişisel sayfa. Yazdığın ya da söylediğin her istek bir **fener** (kutu) olur. Önce önizlenir, “Saklayayım mı?” sorusuna evet dersen asılır.

**Canlı link:** _(eklenecek)_ · **Demo videosu:** _(eklenecek)_

## Neler yapar
- Dokuz kutu türü: not, yapılacaklar, geri sayım, bağlantılar, saat, hava, grafik, alışkanlık, sayaç
- Sürükleme, boyutlandırma, klavyeyle taşıma, “İyileştir”, silme ve geri alma
- Kullanıcı başına ayrı, kalıcı tuval; sesle istek (destekleyen tarayıcılarda)

## Mimari
```mermaid
flowchart LR
  D[Dilek] --> A[/api/widget: Gemini, temperature 0/]
  A -->|JSON| S[Şema doğrulama]
  D -.API yoksa.-> K[Kural çözümleyici] --> S
  S --> O[Önizleme: Saklayayım mı?] -->|Evet| L[(localStorage)]
  L --> C[Hazır bileşenlerle tuval]
```
Model HTML veya kod üretmez; katalogdan tür seçip alan doldurur.

## Teknolojiler
HTML, CSS, JavaScript (derleme adımı yok), Vercel Functions, Gemini, Open-Meteo, Node test, Playwright.

## Kurulum
```bash
npm run dev     # http://localhost:3000, paket kurmadan çalışır
npm test
```
Yapay zekâ için `.env.example` dosyasını `.env` yapıp anahtarı yazın. Anahtarsız durumda basit kural çözümleyici çalışır ve bunu ekranda söyler.

Ekran görüntüleri: `npm install -D @playwright/test`, `npx playwright install chromium`, `npm run shots`.

## Vercel
[Root Directory: bu klasör. Framework: Other. Ortam değişkeni: `GEMINI_API_KEY`. Anahtar depoya yazılmaz.](https://yazilim-gercekleme-ve-test-proje-08-seven.vercel.app/)

## Test sonuçları
`npm test`: kural çözümleyici 10 golden niyette doğru türü üretir; şema, iyileştirme ve yerleşim testleri geçer. Bu sonuç yapay zekâ modelini ölçmez.
Model sonucu (`npm run eval`): _(çalıştırınca buraya yazın)_

## Ekran görüntüleri
![Boş tuval](docs/bos-tuval.png)
![Dolu tuval](docs/dolu-tuval.png)

## Sınırlar
Giriş yalnızca yereldir; gerçek güvenlik sağlamaz ve cihazlar arasında eşitlenmez. `/api/widget` herkese açıktır, anahtarda kota sınırı tutun. Yazdığınız istek ve düzenlenen kutu Google’a gönderilir.

## İş modeli fikri
Kutular ücretsiz; isteğe bağlı gökyüzü temaları tek seferlik küçük bir ücretle.
