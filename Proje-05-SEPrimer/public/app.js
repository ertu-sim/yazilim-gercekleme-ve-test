import { DECISIONS, ROLES, GOALS, LEVELS, intro, ending } from "./story.js";
const app = document.getElementById("app");
let profile, picks, timer;
const h = (html) => { app.innerHTML = html; window.scrollTo(0, 0); };
const $ = (s) => app.querySelector(s);
const select = (name, label, map) => `<label>${label}<select name="${name}">${Object.entries(map).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select></label>`;

function start() {
  clearInterval(timer);
  h(`<h1>SE Primer</h1><p>Sen karar ver, teknik sonucunu gör.</p><form>${select("level", "Seviyen", LEVELS)}${select("role", "Rolün", ROLES)}${select("goal", "Hedefin", GOALS)}<button class="main" data-testid="start">Nöbete başla</button></form>`);
  $("form").onsubmit = (e) => { e.preventDefault(); profile = Object.fromEntries(new FormData(e.target)); picks = []; scene(); };
}
function scene() {
  const i = picks.length, d = DECISIONS[i];
  h(`<p class="step">${d.title} / 3</p>${i === 0 ? `<p class="alarm">${intro(profile.role)}</p>` : ""}<h2>${d.scene}</h2>
  ${profile.goal === d.id ? `<p><b>Hedefin bu karar: ${GOALS[d.id]}.</b></p>` : ""}
  ${profile.level === "new" ? `<p class="hint" data-testid="hint">İpucu: ${d.hint}</p>` : ""}
  ${profile.level === "pro" ? `<p class="alarm" data-testid="timer">60 sn</p>` : ""}
  ${d.options.map((o) => `<button data-testid="${o.id}">${o.text}</button>`).join("")}
  <details><summary>Tutor'a sor</summary><textarea aria-label="Düşüncen" placeholder="Ne düşünüyorsun?"></textarea><button data-ask>Gönder</button><p data-testid="reply" aria-live="polite"></p></details>`);
  d.options.forEach((o) => ($(`[data-testid="${o.id}"]`).onclick = () => result(o)));
  $("[data-ask]").onclick = async () => {
    const out = $('[data-testid="reply"]'), message = $("textarea").value;
    out.textContent = "Düşünüyor";
    try {
      const r = await fetch("/api/tutor", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: d.id, message }) });
      if (!r.ok) throw new Error();
      out.textContent = (await r.json()).reply;
    } catch { out.textContent = d.ask; }
  };
  if (profile.level === "pro") {
    const end = Date.now() + 60000;
    timer = setInterval(() => {
      const left = Math.ceil((end - Date.now()) / 1000);
      if (left > 0) $('[data-testid="timer"]').textContent = `${left} sn`;
      else result({ ok: false, what: "Süre doldu, karar verilemedi.", why: "Olay anında gecikmek de bir karardır: kesinti sürdü ve risk yönetilmedi." });
    }, 250);
  }
}
function result(o) {
  clearInterval(timer);
  picks.push(o);
  h(`<p class="step">Sonuç ${picks.length} / 3</p><h2>Ne oldu?</h2><p>${o.what}</p><h2>Neden oldu?</h2><p>${o.why}</p><button class="main" data-testid="next">Devam</button>`);
  $("button").onclick = () => (picks.length < 3 ? scene() : finish());
}
function finish() {
  const e = ending(picks);
  h(`<section class="${e.good ? "good" : "bad"}" data-testid="ending"><h1>${e.title}</h1><p>${e.text}</p></section><ul>${DECISIONS.map((d, i) => `<li>${d.title}: ${picks[i].ok ? "sağlam" : "riskli"}</li>`).join("")}</ul><button class="main" data-testid="again">Yeniden oyna</button>`);
  $("button").onclick = start;
}
start();
