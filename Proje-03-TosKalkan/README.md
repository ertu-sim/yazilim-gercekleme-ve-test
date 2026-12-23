# ToS Kalkan

Sözleşme sayfalarından, birebir alıntısı kodla doğrulanan Türkçe risk raporu üreten Manifest V3 uzantısı.

**Bu uygulama hukuki tavsiye vermez; yalnızca bilgilendirme amaçlı otomatik risk analizi sunar.**

## Veri akışı

```mermaid
flowchart LR
  A[Sayfa DOM] --> B[content: gizli öğeleri ayıkla]
  B --> C[background]
  C --> D[LLM: güvenilmeyen veri sınırı]
  D --> E[Zod şema]
  E --> F[Alıntı doğrulayıcı]
  C --> G[Kural taraması]
  G --> F
  F --> H[Kodla puan ve belirsizlik]
  H --> I[Yan panel]
```

## Kurulum

```bash
npm install
npm run build
npm test
```

Chrome'da `chrome://extensions` adresinde geliştirici modunu açın, **Paketlenmemiş öğe yükle** ile `dist` klasörünü seçin. Sözleşme sayfasında uzantı simgesine tıklayın. API anahtarı girilmezse **Mock modu** çalışır (LLM değil, sabit kurallar).

## page-agent ile ilişki

page-agent'ın sayfa içinde metin tabanlı DOM okuma yaklaşımı izlendi. Paket bağımlılık olarak kullanılmadı ve demo LLM'i çağrılmıyor. Ödev paketin kendisini şart koşuyorsa bu eksiktir.

## Prompt injection testi

`npm test`: gizli metnin ayıklanması, boş liste döndüren kandırılmış (sahte) model, uydurma alıntı ve sınır etiketi test edilir. Gerçek bir LLM ile test edilmedi.

Sınırlar: görünür metne yazılan talimatlar, görsel arkasına saklanan metin, çok benzer renkler ve CSS sözde öğeleri tam olarak yakalanmayabilir. Alıntı doğrulaması alıntının sayfada olduğunu kanıtlar, açıklamanın doğru olduğunu kanıtlamaz.

## Puan

Yüksek 25, orta 12, düşük 5 puan; en çok 100. Yalnızca doğrulanmış maddeler sayılır.

## Mini eval

1. Beş gerçek sözleşme seçin; metinleri `eval/cases/tos1.txt` ... `tos5.txt` olarak kaydedin.
2. Sonuçlara bakmadan `eval/cases.json` içinde ad, URL ve beklenen kategorileri işaretleyin.
3. `.env.example` dosyasını `.env` yapın, `npm run eval` çalıştırın.

TP, FN ve FP kategori düzeyindedir; madde düzeyinde değildir. Sonuçlar `eval/RESULTS.md` dosyasına yazılır. Henüz gerçek metinle çalıştırılmadı.

## Video

Bir terminalde `npm run demo`, diğerinde `npm run e2e`. Video `cypress/videos` içine kaydedilir. Cypress uzantı panelini süremediği için aynı çıkarma, analiz ve arayüz kodunu kullanan `demo/` sayfaları test edilir; gerçek uzantı gösterimini ayrıca ekran kaydıyla alın.
