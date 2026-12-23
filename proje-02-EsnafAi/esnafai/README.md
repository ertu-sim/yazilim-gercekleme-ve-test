# EsnafAI

KOBİ'ler için sesli ve yazılı randevu asistanı (üniversite projesi, MVP).

## Çalıştırma

```bash
npm ci
npm run dev    # http://localhost:3000
npm test       # 4 işletme için uçtan uca konuşma testi
```

API anahtarı olmadan demo modu çalışır. Gemini için `.env.example` dosyasını `.env.local` adıyla kopyalayıp `GEMINI_API_KEY` yazın. Anahtarı GitHub'a göndermeyin. Vercel'de aynı değişkeni proje ayarlarına ekleyin ve Root Directory olarak `esnafai` seçin.

## Mimari

- `lib/agent.ts`: işletme kataloğu, Türkçe demo çözümleyici, aksiyon motoru
- `app/api/chat/route.ts`: Gemini function calling; hata olursa demo moduna düşer
- `app/page.tsx`: müşteri sohbeti ve esnaf paneli

Model yalnızca bilgiyi çıkarır. Fiyat, çakışma kontrolü ve randevu kaydı kodda yapılır.

## 3 dakikalık demo (diş kliniği)

Başlamadan önce "Demo verisini sıfırla" deyin.

| Süre | Siz | Beklenen |
|---|---|---|
| 0:00-0:30 | Problemi anlatın: usta çalışırken telefona bakamıyor, müşteri kaçıyor. | Boş panel |
| 0:30-0:45 | "Cevapsız çağrı simüle et" | Asistan devreye girer, yanıtlar sesli okunur |
| 0:45-1:15 | "Dişim ağrıyor, yarın saat 14 için randevu istiyorum" | Muayeneyi seçer, adınızı sorar |
| 1:15-1:30 | "Adım Ayşe" | 500 TL özetini okuyup onay ister |
| 1:30-2:00 | "Evet onaylıyorum" | Randevu, kapora, IBAN ve konum kartı; panel güncellenir |
| 2:00-2:30 | Aynı ilk cümleyi tekrar söyleyin | "O saat dolu" der; "Saat 15" deyin ve onaylayın |
| 2:30-3:00 | Panel ve "Özeti WhatsApp ile gönder" | 2 randevu, 2 kurtarılan çağrı, 1.000 TL |

İkinci randevuda ad yeniden sorulur: "Adım Fatma", ardından "Evet" deyin.

## Sınırlar (jüriye açıkça söyleyin)

- Telefon araması ve WhatsApp mesajlaşması simülasyondur; WhatsApp bağlantıları yalnızca hazır metinle paylaşım açar.
- IBAN, işletmeler ve fiyatlar örnektir. Ödeme alınmaz.
- Veriler yalnızca tarayıcıda tutulur; giriş sistemi ve ortak veritabanı yoktur.
- Gemini modunda mesaj metni Google'a gönderilir; gerçek kişisel veri girmeyin.
- Ses tanıma tarayıcıya bağlıdır, internet ve mikrofon izni gerekebilir.
