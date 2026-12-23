# Bi Bilene Sor (Remotion sürümü)

**Takıldığın yeri sor, videosu burada açılsın.**

Bi Bilene Sor, yazılım öğrencisinin sorusuna uygun ders videosunu bulup sayfanın içinde oynatan bir web uygulamasıdır. Konular: web, mobil, oyun, test, Git, programlama, HTTP ve API, algoritma.

**Canlı demo:** _(Vercel adresinizi buraya yazın)_

## Özellikler

- **Soru sor, dersi izle:** 32 ders: 26 YouTube videosu ve Remotion ile üretilen 6 kısa açıklama videosu.
- **Keşfet:** yakın konudan ya da bambaşka bir konudan rastgele ders.
- **Küçük görev:** her dersin ardından uygulayabileceğin bir alıştırma.
- **Kısa kesitler:** YouTube videosunun yalnızca ilgili bölümünü ayarlayıp tarayıcıda saklama.
- **Açık ve koyu tema.**
- **Kendi ürettiğimiz videolar:** değişken, döngü, HTTP, API, algoritma ve sıralama konuları Remotion ile hazırlandı.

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

HTML, CSS, JavaScript, Vercel Functions (`api/sec.js`), Anthropic API (isteğe bağlı), React ve Remotion (video üretimi).

## Proje yapısı

```
web/               arayüz, video listesi ve yönlendirme kuralları
api/sec.js         Vercel'deki seçim ucu
server.py          yerel Python sunucusu
test/              birim testleri
remotion/          video kaynak kodları ve üretim betiği
```

## Yerelde çalıştırma

- Windows: `baslat.bat`
- Mac/Linux: `python3 server.py`, ardından http://localhost:8000
- Testler: `node --test test/yonlendir.test.js`

### Remotion videolarını üretme

```bash
cd remotion
npm ci
npm run render
```

Çıktılar `web/videos/` klasörüne yazılır. Yayından önce bu dosyalar depoda olmalıdır.

