"use client";
import { useEffect, useRef, useState } from "react";
import { BIZ, act, parse, type Booking, type Draft } from "../lib/agent";

type Msg = { me?: boolean; text: string; card?: Booking };
const today = () => new Date().toLocaleDateString("sv-SE");
const KEY = "esnafai.v1";
const SAMPLES: Record<string, string> = { dis: "Dişim ağrıyor, yarın saat 14 için randevu istiyorum", oto: "Yarın saat 10 için yağ değişimi istiyorum", berber: "Bugün saat 17 buçukta saç sakal olur mu", hali: "20 metrekare halım var, yarın saat 11 gelin" };

export default function Page() {
  const [biz, setBiz] = useState("dis");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [all, setAll] = useState<Booking[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [call, setCall] = useState(false);
  const [mode, setMode] = useState("hazır");
  const [listening, setListening] = useState(false);
  const draft = useRef<Draft>({});
  useEffect(() => { try { setAll(JSON.parse(localStorage.getItem(KEY) ?? "[]")); } catch {} }, []);
  const store = (next: Booking[]) => { setAll(next); try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {} };
  const mine = all.filter((x) => x.biz === biz);

  const speak = (s: string) => {
    if (!call || !("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(s); u.lang = "tr-TR"; speechSynthesis.speak(u);
  };
  const send = async (value: string) => {
    if (!value.trim() || busy) return;
    setBusy(true); setText(""); setMsgs((m) => [...m, { me: true, text: value }]);
    const body = { biz, text: value, draft: draft.current, today: today(), taken: mine.map((x) => `${x.date} ${x.time}`) };
    let r;
    try {
      const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (!res.ok) throw new Error();
      r = await res.json();
    } catch {
      // Sunucuya ulaşılamazsa aynı motor tarayıcıda çalışır
      r = { ...act(parse(value, BIZ[biz], body.draft, body.today), BIZ[biz], body.draft, body.taken, body.today), mode: "çevrimdışı demo" };
    }
    draft.current = r.draft; setMode(r.mode);
    const card: Booking | undefined = r.booking && { ...r.booking, id: String(Date.now()), biz, source: call ? "cagri" : "mesaj", createdAt: today() };
    if (card) store([...all, card]);
    setMsgs((m) => [...m, { text: r.reply, card }]); speak(r.reply); setBusy(false);
  };
  const listen = () => {
    const w = window as any, SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) { setMsgs((m) => [...m, { text: "Bu tarayıcı ses tanımayı desteklemiyor. Chrome kullanın veya örnek cümleyi gönderin." }]); return; }
    const rec = new SR(); rec.lang = "tr-TR";
    rec.onresult = (e: any) => send(e.results[0][0].transcript);
    rec.onerror = () => setMsgs((m) => [...m, { text: "Sesi alamadım. Mikrofon iznini kontrol edin veya yazın." }]);
    rec.onend = () => setListening(false);
    setListening(true); rec.start();
  };
  const reset = () => { draft.current = {}; setMsgs([]); };

  const day = mine.filter((x) => x.createdAt === today());
  const revenue = day.reduce((s, x) => s + x.price, 0);
  const recovered = day.filter((x) => x.source === "cagri").length;
  const digest = `${BIZ[biz].name} akşam özeti: ${day.length} randevu, ${recovered} kurtarılan cevapsız çağrı, tahmini ciro ${revenue} TL.`;

  return (
    <main className="mx-auto max-w-5xl p-4">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-3xl font-bold text-emerald-900">EsnafAI</h1>
        <select aria-label="İşletme" className="rounded border p-2" value={biz} onChange={(e) => { setBiz(e.target.value); reset(); }}>
          {Object.entries(BIZ).map(([k, v]) => <option key={k} value={k}>{v.name}</option>)}
        </select>
      </header>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <section className="rounded-xl bg-white p-3 shadow">
          <h2 className="font-bold">Müşteri (WhatsApp ve çağrı simülasyonu)</h2>
          <p className="text-sm text-slate-600">Yanıt modu: {mode}</p>
          <div className="my-2 flex gap-2 text-sm">
            <button className="rounded border p-2" onClick={() => { reset(); setCall(!call); if (!call) setMsgs([{ text: "Cevapsız çağrı yakalandı. Asistan devrede, sizi dinliyorum." }]); }}>{call ? "Çağrıyı bitir" : "Cevapsız çağrı simüle et"}</button>
            <button className="rounded border p-2" disabled={busy} onClick={() => send(SAMPLES[biz])}>Örnek ses kaydını gönder</button>
          </div>
          <div aria-live="polite" className="h-80 overflow-y-auto rounded bg-emerald-50 p-2">
            {msgs.map((m, i) => (
              <div key={i} className={`my-1 flex ${m.me ? "justify-end" : ""}`}>
                <div className={`max-w-[85%] rounded-lg p-2 ${m.me ? "bg-emerald-200" : "bg-white"}`}>
                  {m.text}
                  {m.card && (<div className="mt-2 border-t pt-2 text-sm">
                    <p>Kapora: {BIZ[m.card.biz].deposit} TL</p>
                    <p>IBAN (demo, ödeme yapmayın): TR00 0000 0000 0000 0000 0000 00</p>
                    <a className="mr-3 underline" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BIZ[m.card.biz].address)}`}>Konumu aç</a>
                    <a className="underline" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`Randevu: ${m.card.service}, ${m.card.date} ${m.card.time}`)}`}>WhatsApp'ta paylaş</a>
                  </div>)}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-2">
            <button className="rounded bg-amber-300 px-3" onClick={listen} disabled={listening || busy}>{listening ? "Dinliyor" : "Konuş"}</button>
            <input aria-label="Mesaj" className="min-w-0 flex-1 rounded border p-2" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send(text)} placeholder="Mesajınızı yazın" />
            <button className="rounded bg-emerald-700 px-3 text-white" disabled={busy} onClick={() => send(text)}>Gönder</button>
          </div>
        </section>
        <section className="rounded-xl bg-white p-3 shadow">
          <h2 className="font-bold">Esnaf paneli: akşam özeti</h2>
          <div className="my-3 grid grid-cols-3 gap-2 text-center">
            {[["Bugün alınan", day.length], ["Kurtarılan çağrı", recovered], ["Tahmini ciro (TL)", revenue.toLocaleString("tr-TR")]].map(([l, v]) => (
              <div key={l} className="rounded bg-emerald-900 p-2 text-white"><b className="block text-2xl">{v}</b><span className="text-xs">{l}</span></div>
            ))}
          </div>
          <a className="text-sm underline" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(digest)}`}>Özeti WhatsApp ile gönder</a>
          <h3 className="mt-3 font-bold">Randevular</h3>
          {mine.length === 0 && <p>Henüz randevu yok. Soldan bir talep gönderin.</p>}
          <ul>{[...mine].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).map((x) => (
            <li key={x.id} className="border-b py-2 text-sm">{x.date} {x.time}, {x.name}, {x.service}, {x.price} TL ({x.source === "cagri" ? "çağrı" : "mesaj"})</li>
          ))}</ul>
          <button className="mt-3 text-sm underline" onClick={() => { store([]); reset(); }}>Demo verisini sıfırla</button>
        </section>
      </div>
    </main>
  );
}
