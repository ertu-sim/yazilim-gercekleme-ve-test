# Bi Bilene Sor (Remotion)

Soruna uygun dersi web, mobil, oyun, test ve Git konulu arşivden seçip sayfanın içinde oynatır. Remotion ile üretilen 6 açıklama videosu eklenmiştir.

## Yerelde çalıştırma

- Windows: `baslat.bat`
- Mac/Linux: `python3 server.py`, sonra http://localhost:8000
- Test: `node --test test/yonlendir.test.js`

## Videoları üretme (yayından önce zorunlu)

6 Remotion videosu depoda hazır değildir. Node.js 18+ ve internet gerekir:

```bash
cd remotion
npm ci
npm run render
```

`web/videos/` içinde 6 adet `.mp4` oluşmalı. Bu dosyaları da GitHub’a yükleyin; Vercel videoları kendisi üretmez.

## GitHub'a yükleme

Bu klasörü (`bi-bilene-sor-remotion`) depoya **Add file → Upload files** ile sürükleyin.

## Vercel'de yayınlama

1. **Add New → Project** ile depoyu içe aktarın.
2. **Root Directory:** `bi-bilene-sor-remotion` klasörü (depoda üst klasör varsa yolun tamamı).
3. **Framework Preset:** Other. Build Command ve Output Directory override kapalı; `vercel.json` `web` klasörünü yayınlar.
4. **Deploy** deyin.

İsteğe bağlı: belirsiz sorularda dil modeli için `ANTHROPIC_API_KEY` ortam değişkeni ekleyip yeniden dağıtın. Anahtar yoksa ilk aday oynatılır. Anahtarı depoya yazmayın; uç herkese açık olduğundan harcama sınırı koyun.

Terminalden yayınlamak için bu klasörde: `npx vercel login`, sonra `npx vercel --prod`.

Videolar sahiplerine aittir. Ayrıntılar: `BENI-OKU.md`.
