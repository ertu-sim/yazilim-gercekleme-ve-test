# 🛡️ ToS Kalkan

> Kullanım koşulları, gizlilik politikası ve abonelik sözleşmesi sayfalarından **birebir alıntısı kodla doğrulanan** yapılandırılmış Türkçe risk raporu üreten **Manifest V3 Chrome uzantısı**.

[![Manifest V3](https://img.shields.io/badge/Chrome-Manifest%20V3-blue)](https://developer.chrome.com/docs/extensions/mv3/)
[![Validation](https://img.shields.io/badge/Schema-Zod%20%2B%20Quote%20Verifier-green)]()
[![Testing](https://img.shields.io/badge/E2E-Cypress-lightgrey)]()
[![License](https://img.shields.io/badge/Scope-Akademik%20Proje-orange)]()

> ⚠️ **Yasal Uyarı (Zorunlu Bilgilendirme):**  
> **ToS Kalkan hukuki tavsiye vermez.** Üretilen raporlar, skorlar ve sade Türkçe açıklamalar yalnızca kullanıcı farkındalığını artırmaya yönelik otomatik analiz çıktılarıdır. Hukuki bağlayıcılığı olan kararlar öncesinde orijinal sözleşme metnini incelemeniz veya bir hukuk uzmanına danışmanız gerekir.

---

## 📌 İçindekiler

1. [Projenin Amacı ve Temel İlkeler](#-projenin-amacı-ve-temel-ilkeler)
2. [Öne Çıkan Özellikler](#-öne-çıkan-özellikler)
3. [Veri Akışı ve Sistem Mimarisi](#-veri-akışı-ve-sistem-mimarisi)
4. [Puanlama ve Belirsizlik Modeli](#-puanlama-ve-belirsizlik-modeli)
5. [Kurulum ve Çalıştırma](#-kurulum-ve-çalıştırma)
6. [`page-agent` ile İlişki](#-page-agent-ile-ilişki)
7. [Prompt Injection Savunması, Testler ve Sınırlar](#-prompt-injection-savunması-testler-ve-sınırlar)
8. [Mini Değerlendirme (Eval) Rehberi](#-mini-değerlendirme-eval-rehberi)
9. [Demo Videosu ve Cypress Testleri](#-demo-videosu-ve-cypress-testleri)
10. [Bilinen Kısıtlar ve Gelecek Çalışmalar](#-bilinen-kısıtlar-ve-gelecek-çalışmalar)

---

## 🎯 Projenin Amacı ve Temel İlkeler

İnternet kullanıcılarının büyük çoğunluğu uzun, karmaşık ve hukuki terimlerle dolu sözleşmeleri okumadan onaylamaktadır. Standart yapay zeka özetleyicileri ise iki kritik risk taşır: **halüsinasyon (olmayan maddeyi uydurma)** ve **prompt injection (sayfaya gizlenen talimatlara kanma)**.

ToS Kalkan, bu sorunları çözmek için 4 temel ilke üzerine kurulmuştur:

- **Yapılandırılmış Çıktı:** LLM çıktısı asla serbest metin olarak gösterilmez; katı bir **Zod şeması** ile doğrulanır.
- **Kanıt Zorunluluğu:** Her riskli madde, sayfanın orijinal DOM metninden **birebir alıntı (`exact_quote`)** içermelidir. Kodla doğrulanamayan hiçbir madde rapora ve skora dahil edilmez.
- **Dürüst Belirsizlik:** Metin eksikse, aşırı kısaysa, başka sayfalara yönlendirme yapıyorsa veya doğrulama başarısız olursa sistem tahmin yürütmez; belirsizliği açıkça raporlar.
- **Güvenli İşleme:** Sayfa içeriği her zaman *"güvenilmeyen veri" (untrusted data)* olarak işaretlenir ve sistem talimatlarından kesin sınırlarla ayrılır.

---

## ✨ Öne Çıkan Özellikler

- **Otomatik Gizli Öğe Ayıklama:** Analiz öncesinde DOM'daki görünmez veya manipülatif gizli metinleri temizler.
- **Çift Katmanlı Tespit:** LLM tabanlı semantik analiz ile deterministik **kural taraması (rule-based fallback)** paralel çalışır.
- **Kodla Alıntı Doğrulama:** Üretilen her alıntının normalize edilmiş orijinal sayfa metninde gerçekten var olup olmadığını kontrol eder.
- **Sade Türkçe Çıktı:** Karmaşık sözleşme maddelerini son kullanıcının anlayacağı yalın Türkçe açıklamalarla özetler.
- **Mock / Çevrimdışı Mod:** API anahtarı girilmediğinde sistem sabit kurallarla çalışmaya devam ederek temel akışı kesintisiz gösterir.

---

## 📊 Veri Akışı ve Sistem Mimarisi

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
