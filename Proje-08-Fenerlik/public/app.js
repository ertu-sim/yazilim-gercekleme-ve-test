import { validate } from "./schema.js";
import { localIntent } from "./intent.js";
import { el, body } from "./render.js";
import { COLS, settle, freeSpot } from "./layout.js";
const app = document.getElementById("app"), toastBox = document.getElementById("toast");
let user, boxes = [], draft = null, editing = null, ticks = [], toastTimer;
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { toast("Kaydedilemedi: tarayıcı depolaması dolu veya kapalı."); return false; } };
function toast(text, action) {
  clearTimeout(toastTimer);
  toastBox.replaceChildren(text);
  if (action) toastBox.append(el("button", { textContent: action[0], onclick: () => { action[1](); toastBox.replaceChildren(); } }));
  toastTimer = setTimeout(() => toastBox.replaceChildren(), 7000);
}
const key = () => `fenerlik.kutular.${user}`;
const save = () => write(key(), boxes);
async function hash(text) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
function login() {
  user = null; draft = editing = null;
  const name = el("input", { placeholder: "Kullanıcı adı", required: true, maxLength: 30, ariaLabel: "Kullanıcı adı", autocomplete: "username" });
  const pass = el("input", { placeholder: "Parola (en az 4 karakter)", type: "password", required: true, minLength: 4, ariaLabel: "Parola" });
  app.replaceChildren(el("form", { className: "login", onsubmit: async (e) => {
    e.preventDefault();
    const n = name.value.trim().toLocaleLowerCase("tr"); if (!n) return;
    const users = read("fenerlik.users", {}), h = await hash(`${n}:${pass.value}`);
    if (Object.hasOwn(users, n) && users[n] !== h) return toast("Parola yanlış.");
    users[n] = h; write("fenerlik.users", users); open(n);
  } }, el("h1", { textContent: "Fenerlik" }), el("p", { textContent: "Boş bir gökyüzü. Her dileğin bir fener olur." }), name, pass,
    el("button", { className: "main", textContent: "Giriş yap veya hesap aç" }),
    el("p", { className: "muted", textContent: "Hesabın yalnızca bu tarayıcıda tutulur. Başka bir yerde kullandığın parolayı yazma." })));
}
function open(n) {
  user = n; try { sessionStorage.setItem("fenerlik.user", n); } catch {}
  const stored = read(key(), []); let dropped = 0;
  boxes = (Array.isArray(stored) ? stored : []).flatMap((s) => { try { return [{ ...validate(s), id: String(s.id), x: Number(s.x) || 0, y: Number(s.y) || 0 }]; } catch { dropped++; return []; } });
  if (dropped) { write(`${key()}.yedek`, stored); toast(`${dropped} bozuk kutu açılamadı; yedeği saklandı.`); }
  render();
}
function change(box, patch) { Object.assign(box, patch); box.w = Math.max(1, Math.min(4, box.w)); box.h = Math.max(1, Math.min(4, box.h)); settle(boxes, box); save(); render(); }
function drag(e, box, node, resize) {
  if (matchMedia("(max-width:700px)").matches || e.target.closest("button")) return;
  e.preventDefault();
  const canvas = node.parentElement, cw = (canvas.clientWidth - 32 + 14) / COLS, ch = 149;
  const sx = e.clientX, sy = e.clientY, o = { x: box.x, y: box.y, w: box.w, h: box.h };
  const move = (m) => { const dx = m.clientX - sx, dy = m.clientY - sy; if (resize) { node.style.width = `${o.w * cw - 14 + dx}px`; node.style.height = `${o.h * ch - 14 + dy}px`; } else node.style.transform = `translate(${dx}px,${dy}px)`; };
  const up = (u) => {
    removeEventListener("pointermove", move); removeEventListener("pointerup", up);
    const gx = Math.round((u.clientX - sx) / cw), gy = Math.round((u.clientY - sy) / ch);
    change(box, resize ? { w: Math.min(o.w + gx, COLS - o.x), h: o.h + gy } : { x: o.x + gx, y: o.y + gy });
  };
  addEventListener("pointermove", move); addEventListener("pointerup", up);
}
const place = (b) => matchMedia("(max-width:700px)").matches ? `grid-column:span ${Math.min(b.w, 2)};grid-row:span ${b.h}` : `grid-column:${b.x + 1}/span ${b.w};grid-row:${b.y + 1}/span ${b.h}`;
function card(b, preview) {
  const content = body(b, preview ? () => {} : save); ticks.push([b, content]);
  const node = el("article", { className: `box ${b.color === "sky" ? "sky-c" : b.color}` });
  const head = el("div", { className: "head", tabIndex: preview ? -1 : 0, title: "Sürükle veya ok tuşlarıyla taşı" }, el("h3", { textContent: b.title }));
  node.append(head, content);
  if (preview) return node;
  node.style.cssText = place(b);
  head.onpointerdown = (e) => drag(e, b, node);
  head.onkeydown = (e) => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (d) { e.preventDefault(); change(b, { x: b.x + d[0], y: b.y + d[1] }); } };
  const btn = (textContent, onclick, label) => el("button", { textContent, onclick, ariaLabel: label ?? textContent });
  node.append(el("div", { className: "tools" },
    btn("İyileştir", () => { editing = b; render(); document.getElementById("wish").focus(); }),
    btn("+", () => change(b, { w: b.w + 1 }), "Genişlet"), btn("−", () => change(b, { w: b.w - 1 }), "Daralt"),
    btn("↕", () => change(b, { h: b.h >= 3 ? 1 : b.h + 1 }), "Yüksekliği değiştir"),
    btn("Sil", () => { boxes = boxes.filter((x) => x !== b); if (editing === b) editing = null; save(); render(); toast("Kutu silindi.", ["Geri al", () => { boxes.push(b); settle(boxes, b); save(); render(); }]); })),
    el("span", { className: "grip", onpointerdown: (e) => drag(e, b, node, true) }));
  return node;
}
async function wish(text) {
  const current = editing ? (({ id, x, y, ...rest }) => rest)(editing) : null;
  const now = new Date();
  try {
    let data;
    try {
      const r = await fetch("/api/widget", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text, current, today: now.toLocaleString("sv-SE") }), signal: AbortSignal.timeout(12000) });
      data = await r.json(); if (!r.ok) throw new Error(data.error);
      if (data.widget) data.widget = validate(data.widget);
    } catch { data = { widget: validate(localIntent(text, current, now)), note: "Yapay zekâya ulaşılamadı; basit kurallarla hazırlandı." }; }
    if (data.error) return toast(data.error);
    draft = data.widget;
    if (data.note) toast(data.note);
    render();
  } catch (e) { toast(e.message); }
}
function render() {
  ticks = [];
  const input = el("input", { id: "wish", required: true, maxLength: 500, ariaLabel: "Dileğin", placeholder: editing ? `“${editing.title}” nasıl değişsin?` : "Ne istersin? Örn. 15 Ocak final sınavıma geri sayım" });
  const submit = el("button", { className: "main", textContent: editing ? "Değiştir" : "Yak" });
  const form = el("form", { onsubmit: async (e) => { e.preventDefault(); submit.disabled = true; submit.textContent = "Düşünüyor"; await wish(input.value); submit.disabled = false; submit.textContent = editing ? "Değiştir" : "Yak"; } }, input);
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SR) form.append(el("button", { type: "button", textContent: "Söyle", onclick: () => { const r = new SR(); r.lang = "tr-TR"; r.onresult = (e) => (input.value = e.results[0][0].transcript); r.onerror = () => toast("Ses alınamadı. Mikrofon iznini kontrol et."); try { r.start(); } catch { toast("Mikrofon başlatılamadı."); } } }));
  form.append(submit);
  const dock = el("div", { className: "dock" }, form);
  if (editing) dock.append(el("p", {}, el("button", { textContent: "Düzenlemekten vazgeç", onclick: () => { editing = draft = null; render(); } })));
  const view = [el("header", {}, el("span", { className: "brand", textContent: "Fenerlik" }), el("button", { textContent: `Çıkış (${user})`, onclick: () => { try { sessionStorage.removeItem("fenerlik.user"); } catch {} login(); } })),
    el("main", { className: "canvas" }, ...boxes.map((b) => card(b))), dock];
  if (!boxes.length && !draft) view.push(el("div", { className: "empty" }, el("h2", { textContent: "Gökyüzün henüz boş" }), el("p", { className: "muted", textContent: "Aşağıya bir dilek yaz, ilk fenerini yak." })));
  if (draft) view.push(el("div", { className: "preview" }, card(draft, true), el("div", { className: "ask" }, el("b", { textContent: "Saklayayım mı?" }),
    el("button", { className: "main", textContent: "Evet, as", onclick: () => {
      if (editing) { const box = Object.assign(editing, draft); settle(boxes, box); }
      else boxes.push({ ...draft, id: crypto.randomUUID(), ...freeSpot(boxes, draft.w, draft.h) });
      draft = editing = null; save(); render();
    } }),
    el("button", { textContent: "Hayır", onclick: () => { draft = editing = null; render(); } }))));
  app.replaceChildren(...view);
}
// Saat ve geri sayımı tazele; yazı yazılan kutulara dokunma
setInterval(() => ticks.forEach(([b, c]) => (b.type === "clock" || b.type === "countdown") && c.redraw()), 1000);
matchMedia("(max-width:700px)").addEventListener("change", () => user && render());
let last; try { last = sessionStorage.getItem("fenerlik.user"); } catch {}
if (last) open(last); else login();
