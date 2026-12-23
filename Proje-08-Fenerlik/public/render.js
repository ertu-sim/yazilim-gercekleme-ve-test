// Yalnızca createElement ve textContent: model çıktısı asla HTML olarak yorumlanmaz
export function el(tag, props = {}, ...kids) {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids.filter((k) => k !== null && k !== undefined));
  return n;
}
const WMO = (c) => c === 0 ? "Açık" : c < 4 ? "Parçalı bulutlu" : c < 50 ? "Sisli" : c < 70 ? "Yağmurlu" : c < 80 ? "Karlı" : c < 95 ? "Sağanak" : "Fırtınalı";
const cache = new Map();
async function weather(city) {
  const get = async (u) => { const r = await fetch(u, { signal: AbortSignal.timeout(8000) }); if (!r.ok) throw new Error(); return r.json(); };
  const place = (await get(`https://geocoding-api.open-meteo.com/v1/search?count=1&language=tr&name=${encodeURIComponent(city)}`)).results?.[0];
  if (!place) throw new Error("Şehir bulunamadı");
  const w = await get(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,weather_code`);
  return { name: place.name, temp: Math.round(w.current.temperature_2m), text: WMO(w.current.weather_code) };
}
// save(): kutu içindeki etkileşimleri kalıcı yapar; önizlemede boş geçilir
export function body(b, save) {
  const out = el("div", { className: "body" });
  const draw = () => {
    out.replaceChildren();
    const add = (...k) => out.append(...k);
    const change = () => { save(); draw(); };
    if (b.type === "note") add(el("p", { textContent: b.text }));
    if (b.type === "todo") {
      b.items.forEach((i) => add(el("label", { className: "item" }, el("input", { type: "checkbox", checked: i.done, onchange: (e) => { i.done = e.target.checked; change(); } }), el("span", { textContent: i.text, className: i.done ? "done" : "" }))));
      add(el("input", { placeholder: "Yeni madde, Enter", ariaLabel: "Yeni madde", onkeydown: (e) => { const t = e.target.value.trim(); if (e.key === "Enter" && t && b.items.length < 12) { b.items.push({ text: t, done: false }); change(); } } }));
    }
    if (b.type === "countdown") {
      const end = Date.parse(b.target), left = end - Date.now(), days = Math.floor(left / 864e5);
      add(el("div", { className: "big", textContent: left <= 0 ? "Vakit geldi" : `${days} gün ${Math.floor(left / 36e5) % 24} sa` }), el("small", { textContent: new Date(end).toLocaleString("tr-TR", { dateStyle: "long", timeStyle: "short" }) }));
      if (b.progress) {
        const from = Date.parse(b.start ?? new Date().toISOString().slice(0, 10));
        const pct = Math.min(100, Math.max(0, (100 * (Date.now() - from)) / (end - from || 1)));
        add(el("div", { className: "bar", title: `%${Math.round(pct)}` }, el("i", { style: `width:${pct}%` })));
      }
    }
    if (b.type === "link") b.links.forEach((l) => add(el("a", { href: l.url, textContent: l.label, target: "_blank", rel: "noopener noreferrer" })));
    if (b.type === "clock") { const d = new Date(); add(el("div", { className: "big", textContent: d.toLocaleTimeString("tr-TR") }), el("small", { textContent: d.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" }) })); }
    if (b.type === "weather") {
      const hit = cache.get(b.city);
      if (!hit || Date.now() - hit.at > 6e5) {
        const entry = { at: Date.now() }; cache.set(b.city, entry);
        weather(b.city).then((d) => (entry.data = d), (e) => (entry.error = e.message || "Hava bilgisi alınamadı")).finally(draw);
      }
      const e = cache.get(b.city);
      if (e.data) add(el("div", { className: "big", textContent: `${e.data.temp}°C` }), el("small", { textContent: `${e.data.name}, ${e.data.text} (Open-Meteo)` }));
      else if (e.error) add(el("p", { textContent: e.error }), el("button", { textContent: "Tekrar dene", onclick: () => { cache.delete(b.city); draw(); } }));
      else add(el("p", { textContent: "Gökyüzüne bakılıyor" }));
    }
    if (b.type === "chart") { const max = Math.max(1, ...b.points.map((p) => p.value)); add(el("div", { className: "chart" }, ...b.points.map((p) => el("div", {}, el("span", { textContent: p.value }), el("i", { style: `height:${(70 * p.value) / max}%` }), el("span", { textContent: p.label }))))); }
    if (b.type === "habit") add(el("div", { className: "days" }, ...["Pt", "Sa", "Ça", "Pe", "Cu", "Ct", "Pz"].map((d, i) => el("button", { textContent: d, className: b.days[i] ? "on" : "", ariaPressed: String(b.days[i]), onclick: () => { b.days[i] = !b.days[i]; change(); } }))), el("small", { textContent: `Bu hafta ${b.days.filter(Boolean).length}/7` }));
    if (b.type === "counter") add(el("div", { className: "big", textContent: `${b.value} / ${b.goal}` }), el("button", { textContent: "+1", onclick: () => { b.value++; change(); } }), el("button", { textContent: "Sıfırla", onclick: () => { b.value = 0; change(); } }));
  };
  draw();
  out.redraw = draw;
  return out;
}
