# SE Primer (YZM301)

Sağlık randevu sistemi krizinde 3 karar, 2 son. Tüm hasta bilgileri kurgusaldır.

```bash
npm run dev      # http://localhost:3000 (kurulum gerekmez)
npm test
npm run eval     # 20 tutor cevabı; sonra eval/results.json içinde etiketleyin
npm run score
```

Cypress: `npm install -D cypress`, bir terminalde `npm run dev`, diğerinde `npm run e2e`.

## Vercel
Root Directory: bu klasör (`api` ve `public` içeren). Framework Preset: Other. Build Command ve Output Directory override kapalı. Gemini için `GEMINI_API_KEY` ortam değişkeni ekleyip yeniden dağıtın.

## Yapmadığım 3 özellik
- Kullanıcı hesabı: tek oturumluk oyun için gereksiz kişisel veri toplardı.
- İkinci bölüm: bir haftada tek senaryoyu iyi test etmek daha değerli.
- Skor tablosu: rekabet, kararın nedenini okumak yerine acele etmeyi ödüllendirirdi.
