# İki ayrı oturum

## Oturum 1: inceleme
G*Power'ın bağımsız iki ortalama t testi a priori hesabını REA ile incele. Özellikle kılavuzda olmayan davranışları ara: grup oranında yuvarlama, çok küçük ve büyük etki, d=0 ve negatif d, sınır değerleri. Her bulguyu nasıl gözlediğinle birlikte EVIDENCE.md dosyasına, davranış tanımını SPEC.md dosyasına yaz. Koda dokunma; decompile çıktısını repoya koyma.

## Oturum 2: temiz oda (yeni ve boş bir klasörde)
Yalnızca ekteki SPEC.md dosyasını kullanarak public/engine.js dosyasını yaz. `sampleSize({d,alpha,power,tails,ratio})` işlevi `{n1,n2,total,df,ncp,tCrit,actualPower}` döndürsün. Belirsiz bir nokta varsa tahmin etme, sor.
