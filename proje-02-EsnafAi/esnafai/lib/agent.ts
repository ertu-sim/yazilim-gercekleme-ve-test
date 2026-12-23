export type Service = { name: string; price: number; words: string[]; perM2?: boolean };
export type Biz = { name: string; deposit: number; address: string; services: Service[] };
export const BIZ: Record<string, Biz> = {
  dis: { name: "Gülüş Diş Kliniği (örnek)", deposit: 300, address: "Kırıkkale Merkez", services: [
    { name: "Muayene", price: 500, words: ["muayene", "kontrol", "ağrı", "ağrıyor"] },
    { name: "Diş taşı temizliği", price: 1500, words: ["temizli", "diş taşı"] },
    { name: "Dolgu", price: 2000, words: ["dolgu", "çürük"] }] },
  oto: { name: "Usta Oto Servis (örnek)", deposit: 500, address: "Kırıkkale Sanayi Sitesi", services: [
    { name: "Yağ değişimi", price: 2500, words: ["yağ"] },
    { name: "Fren bakımı", price: 3000, words: ["fren", "balata"] },
    { name: "Periyodik bakım", price: 5000, words: ["periyodik", "bakım"] }] },
  berber: { name: "Makas Berber (örnek)", deposit: 100, address: "Yahşihan", services: [
    { name: "Saç ve sakal", price: 500, words: ["saç sakal", "saç ve sakal"] },
    { name: "Saç kesimi", price: 350, words: ["saç", "tıraş"] },
    { name: "Sakal", price: 200, words: ["sakal"] }] },
  hali: { name: "Pak Halı Yıkama (örnek)", deposit: 200, address: "Kırıkkale Merkez", services: [
    { name: "Halı yıkama", price: 80, perM2: true, words: ["halı", "yıka"] }] },
};

export type Draft = { service?: string; date?: string; time?: string; name?: string; phone?: string; m2?: number; asking?: string };
export type Booking = Required<Pick<Draft, "service" | "date" | "time" | "name">> & { id: string; biz: string; price: number; phone?: string; source: "mesaj" | "cagri"; createdAt: string };
export type Args = Partial<Draft> & { intent?: "onay" | "iptal" | "bilgi" };

const DAYS = ["pazar", "pazartesi", "salı", "çarşamba", "perşembe", "cuma", "cumartesi"];
const iso = (d: Date) => d.toISOString().slice(0, 10);
export function addDays(today: string, n: number) { const d = new Date(today + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return iso(d); }

// Demo modu: API anahtarı olmadan kural tabanlı Türkçe çözümleme
export function parse(text: string, biz: Biz, draft: Draft, today: string): Args {
  const t = text.toLocaleLowerCase("tr").trim(), a: Args = {};
  const words = t.split(/[^a-zçğıöşü0-9]+/);
  if (words.includes("iptal") || words.includes("vazgeçtim")) return { intent: "iptal" };
  if (["evet", "onaylıyorum", "onayla", "tamam", "olur"].some((w) => words.includes(w))) a.intent = "onay";
  if (t.includes("fiyat") || t.includes("ne kadar") || t.includes("kaç para")) a.intent = "bilgi";
  const s = biz.services.find((x) => x.words.some((w) => t.includes(w)));
  if (s) a.service = s.name;
  const m2 = t.match(/(\d+)\s*(m2|m²|metre)/) ?? (draft.asking === "m2" ? t.match(/(\d+)/) : null);
  if (m2) a.m2 = Number(m2[1]);
  if (t.includes("bugün")) a.date = today;
  else if (t.includes("yarın")) a.date = addDays(today, 1);
  else {
    const day = [...DAYS.keys()].reverse().find((i) => words.includes(DAYS[i]));
    if (day !== undefined) a.date = addDays(today, ((day - new Date(today + "T12:00:00Z").getUTCDay() + 7) % 7) || 7);
  }
  const tm = t.match(/saat\s*(\d{1,2})(?:[:.](\d{2}))?(\s*buçuk)?/) ?? t.match(/(\d{1,2})[:.](\d{2})/) ?? (draft.asking === "time" ? t.match(/^(\d{1,2})()(\s*buçuk)?/) : null);
  if (tm) {
    let h = Number(tm[1]); if (h < 8) h += 12;
    a.time = `${String(h).padStart(2, "0")}:${tm[3] ? "30" : tm[2] || "00"}`;
  }
  const phone = t.replace(/\s/g, "").match(/0?5\d{9}/); if (phone) a.phone = phone[0];
  const nm = text.match(/(?:adım|ismim)\s+([A-Za-zÇĞİÖŞÜçğıöşü]+(?:\s+[A-ZÇĞİÖŞÜ][a-zçğıöşü]+)?)/i);
  if (nm) a.name = nm[1];
  else if (draft.asking === "name" && !a.intent && /^[A-Za-zÇĞİÖŞÜçğıöşü ]{2,40}$/.test(text.trim()) && words.length <= 3) a.name = text.trim();
  return a;
}

const tl = (n: number) => `${n.toLocaleString("tr-TR")} TL`;

// Aksiyon motoru: fiyat, doğrulama, çakışma ve randevu kaydı burada. Model karar veremez, yalnızca bilgi çıkarır.
export function act(args: Args, biz: Biz, draft: Draft, taken: string[], today: string) {
  if (args.intent === "iptal") return { reply: "Talebinizi iptal ettim. Başka nasıl yardımcı olabilirim?", draft: {} as Draft };
  const d: Draft = { ...draft };
  const s0 = biz.services.find((x) => x.name === args.service); if (s0) d.service = s0.name;
  if (args.date && /^\d{4}-\d\d-\d\d$/.test(args.date) && args.date >= today) d.date = args.date;
  if (args.time && /^([01]\d|2[0-3]):[0-5]\d$/.test(args.time)) d.time = args.time;
  if (args.m2 && args.m2 > 0 && args.m2 < 1000) d.m2 = args.m2;
  if (args.name) d.name = String(args.name).slice(0, 40);
  if (args.phone) d.phone = String(args.phone).slice(0, 15);
  const s = biz.services.find((x) => x.name === d.service);
  const ask = (asking: string, reply: string) => ({ reply, draft: { ...d, asking } as Draft });
  if (!s) return ask("service", `Merhaba, ${biz.name}. Hizmetlerimiz: ${biz.services.map((x) => `${x.name} ${tl(x.price)}${x.perM2 ? "/m²" : ""}`).join(", ")}. Hangisini istersiniz?`);
  if (s.perM2 && !d.m2) return ask("m2", `${s.name} metrekaresi ${tl(s.price)}. Toplam kaç metrekare?`);
  const price = s.perM2 ? s.price * d.m2! : s.price;
  const head = args.intent === "bilgi" ? `${s.name} ücreti ${tl(price)}. ` : "";
  if (!d.date) return ask("date", `${head}Hangi gün gelmek istersiniz?`);
  if (!d.time) return ask("time", `${head}Saat kaç uygun? 09:00 ile 19:00 arasında çalışıyoruz.`);
  if (d.time < "09:00" || d.time > "19:00") { delete d.time; return ask("time", "Bu saatte kapalıyız. 09:00 ile 19:00 arasında bir saat söyler misiniz?"); }
  if (taken.includes(`${d.date} ${d.time}`)) { delete d.time; return ask("time", "O saat dolu. Başka bir saat söyler misiniz?"); }
  if (!d.name) return ask("name", `${head}Randevu için adınızı alabilir miyim?`);
  if (d.asking === "confirm" && args.intent === "onay") {
    const booking = { service: s.name, date: d.date, time: d.time, name: d.name, phone: d.phone, price };
    return { reply: `${d.name}, randevunuz oluşturuldu: ${d.date} saat ${d.time}. Kapora ve konum bilgisi aşağıda.`, draft: {} as Draft, booking };
  }
  return ask("confirm", `${d.name}, ${d.date} saat ${d.time} için ${s.name}, tahmini ${tl(price)}. Onaylıyor musunuz?`);
}
