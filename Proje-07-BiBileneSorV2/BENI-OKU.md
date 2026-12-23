# Bi Bilene Sor
Soruna uygun dersi web, mobil, oyun, test ve Git konulu 26 videoluk arşivden seçip sayfanın içinde oynatır.

## Çalıştırma
Windows: `baslat.bat` (Python gerekmez). Dil modeli katmanı ya da Mac/Linux için: `python3 server.py`, sonra http://localhost:8000
`index.html` dosyasına çift tıklama: YouTube oynatıcısı dosyadan açılınca çalışmayabilir. İnternet gerekir.

## Mimari
1. Kural tabanlı yönlendirme: soru netse karar burada verilir.
2. Belirsizse dil modeli yalnızca aday videolar arasından seçer (isteğe bağlı, `ANTHROPIC_API_KEY` ortam değişkeni gerekir).
3. Anahtar yoksa ya da model hata verirse ilk aday oynatılır.

## Testler
`node --test test/yonlendir.test.js`

Videolar sahiplerine aittir; YouTube üzerinden oynatılır.

## Kısa kesitler
Video açılınca "Kesiti ayarla" bölümüne başlangıç ve bitiş yaz. Kayıt yalnızca o tarayıcıda kalır.
Başka bilgisayara taşımak için "Kesitleri dışa aktar" çıktısını `web/js/kesitler.js` içine yapıştır.

## Remotion ile video üretimi
Programlama, HTTP ve API, Algoritma bölümlerinin videoları Remotion (React ile video) kullanılarak üretilir.
Node.js 18+ gerekir. İlk çalıştırmada Remotion kendi Chrome'unu indirir (internet gerekir).
```
cd remotion
npm install
npm run render
```
Videolar `web/videos/` klasörüne yazılır. Yeni video için `remotion/src/videolar.mjs` ve `web/js/veri.js` dosyalarına aynı kimlikle kayıt ekle.
Yayına almadan önce `web/videos` klasörünün dolu olduğunu kontrol et.
