# Bi Bilene Sor

**Takıldığın yeri sor, videosu burada açılsın.**

Bi Bilene Sor, yazılım öğrencisinin sorusuna uygun ders videosunu bulup sayfanın içinde oynatan bir web uygulamasıdır. Konular: web, mobil, oyun, test ve Git.

**Canlı demo:** _(Vercel adresinizi buraya yazın)_

## Özellikler

- **Soru sor, dersi izle:** 26 YouTube ders videosu.
- **Keşfet:** yakın konudan ya da bambaşka bir konudan rastgele ders.
- **Küçük görev:** her dersin ardından uygulayabileceğin bir alıştırma.
- **Kısa kesitler:** YouTube videosunun yalnızca ilgili bölümünü ayarlayıp tarayıcıda saklama.
- **Açık ve koyu tema.**

## Nasıl çalışır?

```mermaid
flowchart LR
  S[Soru] --> K{Kural tabanlı yönlendirme}
  K -->|net| V[Videoyu oynat]
  K -->|belirsiz| M[Dil modeli adaylardan seçer] --> V
  K -->|eşleşme yok| Y[Konu listesine yönlendir]
```

Dil modeli isteğe bağlıdır ve yalnızca aday videolar arasından seçim yapar. Anahtar yoksa veya hata olursa ilk aday oynatılır.

## Teknolojiler

HTML, CSS, JavaScript, Vercel Functions (`api/sec.js`), Anthropic API (isteğe bağlı).

## Proje yapısı

```
web/               arayüz, video listesi ve yönlendirme kuralları
api/sec.js         Vercel'deki seçim ucu
server.py          yerel Python sunucusu
test/              birim testleri
```

## Yerelde çalıştırma

- Windows: `baslat.bat`
- Mac/Linux: `python3 server.py`, ardından http://localhost:8000
- Testler: `node --test test/yonlendir.test.js`

## Vercel'de yayınlama

Depoyu Vercel'e aktarın; **Root Directory** olarak `bi-bilene-sor`, **Framework Preset** olarak Other seçin. Dil modeli için isteğe bağlı `ANTHROPIC_API_KEY` ortam değişkeni eklenir. Anahtar depoya yazılmaz.

## Notlar

YouTube videoları sahiplerine aittir ve YouTube üzerinden oynatılır. Kullanılan yazı tipi ve simgelerin lisansları `web/vendor/` klasöründedir.
