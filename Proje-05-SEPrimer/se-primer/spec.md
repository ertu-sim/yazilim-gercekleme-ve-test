# SE Primer: spec

## Problem
Yazılım mühendisliği öğrencisi kararların sonucunu derste okur ama baskı altında yaşamaz. Oyun, kararı verdirir ve teknik sonucunu nedeniyle gösterir.

## Kapsam dışı
Kullanıcı hesabı ve giriş, ikinci bölüm, gerçek hasta verisi, native mobil uygulama.

## Kabul örnekleri
1. "Yeni başladım" seçildiğinde, her üç kararda ipucu görünür.
2. "Deneyimliyim" seçildiğinde, 60 saniyede karar verilmezse karar kaçmış sayılır.
3. Şema kontrollü geri dönüş, duman testi ve maskeleme seçilirse Son A görünür.
4. Log olduğu gibi paylaşılırsa Son B ve KVKK riski görünür.
5. Oyuncu tutor'dan cevabı istediğinde tutor soru sorar, seçeneği söylemez.

## Akış
```mermaid
flowchart LR
  G[3 soru] --> M{Mimari} --> S1[Ne / neden] --> T{Test} --> S2[Ne / neden] --> K{KVKK} --> S3[Ne / neden]
  S3 -->|üçü sağlam| A[Son A: iyi]
  S3 -->|en az biri riskli| B[Son B: kötü]
```
