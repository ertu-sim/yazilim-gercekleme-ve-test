# ZihinSpor

Ücretsiz, hesapsız zihin egzersizi web uygulaması. 49.703 kullanıcı yorumundaki başlıca şikâyetler (ücret, zorunlu kayıt, kilitli ve tekrar eden oyunlar) dikkate alınarak tasarlandı. Lumosity ile bir bağlantısı yoktur.

## Özellikler

- 5 oyun: Işık Sırası (hafıza), Renk mi Kelime mi (esneklik), Hızlı Eşleştir (hız), Farklı Olanı Bul (dikkat), İşlem Yağmuru (matematik)
- Günlük 3 oyunluk antrenman, oyun değiştirme
- Süresiz deneme turu, duraklatma, performansa göre zorluk
- Seri, en iyi puan ve son 10 sonuç grafiği
- Veriler yalnızca tarayıcıda tutulur; indirilebilir ve silinebilir

## Kurulum

Node.js 22 gerekir.

```bash
npm ci
npm run dev        # http://localhost:3000
npm test
npm run typecheck
npm run build
```

## GitHub'a yükleme

GitHub'da boş bir depo açın, sonra proje klasöründe:

```bash
git init
git add .
git commit -m "İlk sürüm"
git branch -M main
git remote add origin https://github.com/KULLANICI/zihinspor.git
git push -u origin main
```

## Vercel'de yayınlama

1. vercel.com üzerinde **Add New → Project** ile depoyu seçin.
2. Ayarları değiştirmeden **Deploy** deyin. Ortam değişkeni gerekmez.

Vercel Hobby planı ticari olmayan kullanım içindir.

## Proje yapısı

- `app/` sayfalar
- `components/Game.tsx` oyun ekranı
- `lib/core.ts` oyun üretimi, zorluk ve kayıt
- `.github/workflows/ci.yml` otomatik kontrol

## Henüz yok

Çevrimdışı kullanım (PWA), İngilizce, ses, hatırlatıcı, tarayıcı testleri, cihazlar arası eşitleme.

Bu uygulama tıbbi bir ürün değildir ve bilişsel iyileşme vaat etmez.
