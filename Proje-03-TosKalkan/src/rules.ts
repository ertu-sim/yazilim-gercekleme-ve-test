import type { LlmClauseT } from "./schema";
type Rule = [LlmClauseT["category"], LlmClauseT["severity"], RegExp, string, string];
const RULES: Rule[] = [
  ["Veri Paylaşımı", "high", /(share|sell|disclose).{0,80}(third[- ]part|partners|advertis)|üçüncü (taraf|kişi).{0,80}(paylaş|aktar|sat)/i, "Verileriniz üçüncü taraflarla paylaşılabilir.", "Paylaşımı kapatma veya itiraz seçeneğini arayın."],
  ["Otomatik Yenileme", "high", /(automatically|auto-?)\s?renew|otomatik (olarak )?(yenile|uzat)/i, "Abonelik kendiliğinden yenilenebilir.", "İptal tarihini takviminize ekleyin."],
  ["Tek Taraflı Değişiklik", "medium", /(change|modify|amend).{0,80}(at any time|without (prior )?notice)|(dilediği|herhangi bir) zaman.{0,60}değiştir/i, "Koşullar sizin onayınız olmadan değişebilir.", "Değişiklik bildirimlerini takip edin."],
  ["Sorumluluk Reddi", "medium", /not (be )?liable|"?as is"?|sorumlu (değildir|tutulamaz)|sorumluluk kabul etmez/i, "Zarar durumunda şirketin sorumluluğu sınırlanıyor.", "Önemli verilerinizi yedekleyin."],
  ["Hesap Feshi", "high", /(terminate|suspend).{0,60}account|hesab(ınızı|ı).{0,60}(kapat|askıya|sonlandır|feshed)/i, "Hesabınız kapatılabilir veya askıya alınabilir.", "İçeriklerinizin kopyasını saklayın."],
  ["Tahkim/Yetki", "high", /arbitration|class action|tahkim|mahkemeleri.{0,30}yetkili/i, "Dava yolunuz veya yetkili mahkeme sınırlanabilir.", "Uyuşmazlık maddesini dikkatle okuyun."],
];
export function scan(text: string): LlmClauseT[] {
  const sentences = text.split(/(?<=[.!?])\s+|\n/).map((s) => s.trim()).filter((s) => s.length >= 20 && s.length <= 600);
  return RULES.flatMap(([category, severity, re, plain_turkish_explanation, actionable_warning]) => {
    const exact_quote = sentences.find((s) => re.test(s));
    return exact_quote ? [{ category, severity, plain_turkish_explanation, exact_quote, actionable_warning }] : [];
  });
}
