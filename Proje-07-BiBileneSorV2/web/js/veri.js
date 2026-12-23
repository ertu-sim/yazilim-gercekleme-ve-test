const KONULAR = {
 Web:["web","html","css","site"], Mobil:["mobil","flutter","android","react"],
 Oyun:["oyun","unity","karakter"], Test:["test","junit","selenium","birim"],
 Git:["git","branch","commit","merge","repo"],
 Programlama:["programlama","degisken","dongu"], "HTTP ve API":["http","api"], Algoritma:["algoritma"]
};
// [YouTube kimliği, konu, soru, ayırt edici kelimeler]
const VIDEOLAR = [
["y745R3Lv9WI","Web","HTML ve CSS ile responsive web sitesi nasıl yapılır?","responsive html"],
["NnZ3qr6yXzU","Web","CSS Flexbox nasıl kullanılır?","flex"],
["0No5hlAG-k8","Web","CSS bir HTML sayfasına nasıl eklenir?","ekle yontem"],
["2vTcTwFJBXk","Web","CSS display özelliği nasıl kullanılır?","display inline block"],
["CpifdqZmSRA","Web","JavaScript ile ajans web sitesi nasıl yapılır? (İngilizce)","javascript ajans"],
["2M1fPBjuwlE","Mobil","Mobil uygulama yapmaya nasıl başlanır?","basla"],
["0ercxbndtbc","Mobil","Flutter ve Android Studio nasıl kurulur?","kurul kurulum studio"],
["x5dk0U0k88s","Mobil","Flutter ile uygulama nasıl geliştirilir?","flutter"],
["Ykzn1yhgChI","Mobil","React Native'de liste ve kaydırma nasıl yapılır?","native liste kaydir scroll"],
["KE4BcS9sB2Y","Oyun","Unity ile 2D oyun nasıl yapılır?","2d"],
["gcXN93cN7v8","Oyun","Unity'de karakter nasıl hareket ettirilir?","hareket"],
["dafdCJKbiKw","Oyun","Unity'de karakter nasıl zıplatılır?","zipla"],
["cLS-COZqEIM","Oyun","Unity'de 2D animasyon nasıl yapılır?","animasyon"],
["NPf8JePVYP0","Oyun","Unity'de animasyona collider nasıl eklenir?","collider carpisma temas"],
["RvJtUbVAQT8","Oyun","Unity'de saldırı animasyonu nasıl eklenir?","saldiri"],
["534HcB8gxIU","Test","Unit test nedir, nasıl yapılır?","unit neden"],
["6XFStFstsJI","Test","JUnit ile test nasıl yazılır?","junit yaz"],
["qaKK6U3jGfs","Test","JUnit nedir?","junit nedir"],
["IBWJCk2SHYk","Test","Selenium testleri paralel nasıl çalıştırılır? (İngilizce)","selenium paralel"],
["-fXUIAa_nVM","Test","Selenium testi komut satırından nasıl çalıştırılır? (İngilizce)","selenium komut"],
["7foV53lJhVQ","Git","Git ve GitHub nasıl kullanılır?","github"],
["aAa-IYozokg","Git","GitHub'da repo nasıl oluşturulur?","repo olustur"],
["97tra1iy8Rc","Git","Git branch nedir, ne için kullanılır?","branch dal nedir"],
["ZJRDNBC72O0","Git","Git'te branch ve merge nasıl yapılır?","branch merge"],
["dyX8MwdMpFE","Git","GitHub'da kodlar nasıl birleştirilir?","birlestir merge"],
["2ND0HpiZXHs","Git","SourceTree ile merge nasıl yapılır?","sourcetree"],
// Remotion ile üretilen videolar (web/videos/ klasöründen oynar)
["remotion-degisken","Programlama","Değişken nedir?","degisken",1],
["remotion-dongu","Programlama","Döngü (for) nasıl çalışır?","dongu",1],
["remotion-http","HTTP ve API","HTTP istek ve yanıt nasıl çalışır?","",1],
["remotion-api","HTTP ve API","API nedir?","api",1],
["remotion-algoritma","Algoritma","Algoritma nedir?","",1],
["remotion-siralama","Algoritma","Sıralama (bubble sort) nasıl çalışır?","siralama bubble",1]
].map(([id,konu,soru,ek,yerel]) => ({id,konu,soru,yerel:!!yerel,ek:ek.split(" ").filter(Boolean)}));
if (typeof module !== "undefined") module.exports = {KONULAR, VIDEOLAR};
