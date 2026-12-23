const ekran = document.getElementById("ekran");
ekran.innerHTML = `<section class="balon"><h1>Takıldığın yeri sor, videosu burada açılsın.</h1>
<form id="sor"><input id="soru" required placeholder="Örneğin: unit test nasıl yapılır?" aria-label="Sorun"><button>Sor</button></form></section>
<div id="cevap" aria-live="polite"></div><h2>Keşfet</h2>
<p><button id="yakin">Yakın konudan ders</button> <button id="farkli">Bambaşka bir şey</button></p>
<h2>Sorabileceğin ${VIDEOLAR.length} soru</h2>
<div class="liste">${Object.keys(KONULAR).map(k => `<details><summary><b>${k}</b></summary>${VIDEOLAR.filter(v => v.konu === k).map(v => `<button data-id="${v.id}">${v.soru}</button>`).join("")}</details>`).join("")}</div>`;
const cevap = document.getElementById("cevap");
const GOREV = {Web:"Aynısını boş bir HTML sayfasında dene.",Mobil:"Emülatörde küçük bir ekran yap.",Oyun:"Boş bir sahnede tek karakterle dene.",Test:"Bir fonksiyon için iki test yaz.",Git:"Deneme deposunda bir commit at.",Programlama:"Aynı kodu kendi bilgisayarında yaz.","HTTP ve API":"Tarayıcıda geliştirici araçlarının Ağ sekmesini aç.",Algoritma:"Beş sayıyı kâğıtta sırala."};
let son = null, istek = 0, kayitli = {};
try { kayitli = JSON.parse(localStorage.getItem("kesitler")) || {}; } catch {}
const kesit = id => id in kayitli ? kayitli[id] : KESITLER[id];
function oynat(v, not = "") {
  son = v;
  if (v.yerel) {
    cevap.innerHTML = `<h2>${v.soru}</h2><p>${not}</p><video controls preload="metadata" src="videos/${v.id}.mp4" onerror="this.insertAdjacentHTML('afterend','<p>Video bulunamadı. remotion klasöründe npm run render komutunu çalıştır.</p>')" style="width:100%;border-radius:16px;background:#000"></video><p><b>Küçük görev:</b> ${GOREV[v.konu]}</p>`;
    cevap.scrollIntoView({behavior:"smooth"});
    return;
  }
  cevap.innerHTML = `<h2>${v.soru}</h2><p>${not}</p><iframe src="${kesitAdresi(v.id, kesit(v.id))}" title="Ders videosu" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><p>${kesit(v.id) ? `Kısa kesit: ${kesit(v.id).map(sure).join(" - ")}` : "Videonun tamamı"}</p>
<details><summary>Kesiti ayarla</summary><p><input id="bas" placeholder="Başlangıç, örn. 12:30" aria-label="Başlangıç"> <input id="bit" placeholder="Bitiş, örn. 15:00" aria-label="Bitiş"></p>
<button id="kaydet">Kaydet ve oynat</button> <button id="tam">Tüm video</button> <button id="aktar">Kesitleri dışa aktar</button><p id="bilgi"></p></details><p><b>Küçük görev:</b> ${GOREV[v.konu]}</p>`;
  const al = id => document.getElementById(id);
  const sakla = k => { kayitli[v.id] = k; try { localStorage.setItem("kesitler", JSON.stringify(kayitli)); } catch {} oynat(v, not); };
  al("kaydet").onclick = () => {
    const a = saniye(al("bas").value), b = saniye(al("bit").value);
    if (a === null || b === null || b <= a) al("bilgi").textContent = "Süreleri dakika:saniye yaz; bitiş başlangıçtan sonra olmalı.";
    else sakla([a, b]);
  };
  al("tam").onclick = () => sakla(null);
  al("aktar").onclick = () => {
    const hepsi = Object.fromEntries(Object.entries({...KESITLER, ...kayitli}).filter(([, k]) => k));
    al("bilgi").innerHTML = `<textarea rows="8" aria-label="Kesit listesi">const KESITLER = ${JSON.stringify(hepsi, null, 1)};</textarea>`;
  };
  cevap.scrollIntoView({behavior:"smooth"});
}
document.getElementById("sor").onsubmit = async e => {
  e.preventDefault();
  const benim = ++istek, soru = document.getElementById("soru").value;
  const {durum, adaylar} = yonlendir(soru, VIDEOLAR, KONULAR);
  if (durum === "yok") { cevap.innerHTML = "<p><b>Arşivde bu soruya uygun bir video yok.</b> Aşağıdaki listeden konulara bakabilirsin.</p>"; return; }
  let secim = adaylar[0];
  if (durum === "belirsiz") {
    cevap.textContent = "En uygun ders seçiliyor…";
    try {
      const y = await fetch("/api/sec", {method:"POST", body:JSON.stringify({soru, adaylar:adaylar.map(a => ({id:a.id, soru:a.soru}))}), signal:AbortSignal.timeout(8000)});
      const {id} = await y.json();
      secim = adaylar.find(a => a.id === id) || secim;
    } catch {} // model yoksa kuralın ilk adayı kullanılır
  }
  if (benim === istek) oynat(secim);
};
ekran.querySelectorAll("[data-id]").forEach(b => b.onclick = () => { istek++; oynat(VIDEOLAR.find(v => v.id === b.dataset.id)); });
const rastgele = ayni => {
  istek++;
  const havuz = VIDEOLAR.filter(v => !son || (v !== son && (v.konu === son.konu) === ayni));
  oynat(havuz[Math.floor(Math.random() * havuz.length)], "Keşfet önerisi");
};
document.getElementById("yakin").onclick = () => rastgele(true);
document.getElementById("farkli").onclick = () => rastgele(false);
document.getElementById("tema").onclick = () => document.body.classList.toggle("koyu");
lucide.createIcons();
if (location.protocol === "file:") ekran.insertAdjacentHTML("afterbegin", "<p role='alert'><b>Videolar bu şekilde açılmaz.</b> Bu sekmeyi kapat ve proje klasöründeki baslat.bat dosyasını çalıştır.</p>");
