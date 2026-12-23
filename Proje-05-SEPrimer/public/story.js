export const DECISIONS = [
  { id: "mimari", title: "Karar 1: Mimari", scene: "Dün gece çıkan sürümden sonra randevu ekranı hata veriyor.",
    hint: "Geri dönüş güvenli mi? Sürümle birlikte veritabanında neyin değiştiğine bak.",
    ask: "Geri dönmeden önce veritabanı şemasının değişip değişmediğini nasıl anlarsın?",
    options: [
      { id: "rollback", ok: true, text: "Şemayı kontrol edip eski sürüme dön", what: "Sistem bilinen son sağlam sürüme döndü.", why: "Şema değişmediği için geri dönüş güvenliydi ve kesinti kısa sürdü. Şema değişmiş olsaydı veri uyumu ayrıca planlanmalıydı." },
      { id: "hotfix", ok: false, text: "Canlıda yama yap", what: "Yama bir hatayı kapatırken yenisini açtı.", why: "İncelenmemiş değişiklik canlıda denendi; kesinti uzadı ve neyin bozulduğu belirsizleşti." }] },
  { id: "test", title: "Karar 2: Test", scene: "Düzeltilmiş sürüm hazır. Bekleme salonu doluyor.",
    hint: "Birkaç dakikalık kontrol hangi kritik akışı doğrulayabilir?",
    ask: "Yayından sonra bir şey bozuksa bunu ilk kim fark eder ve bunun bedeli ne olur?",
    options: [
      { id: "now", ok: false, text: "Hemen yayına al", what: "Randevu listesi açıldı ama yeni kayıtlar kaydedilmedi.", why: "Kritik akış denenmediği için hatayı hastalar ve görevliler buldu." },
      { id: "smoke", ok: true, text: "Önce kısa duman testi koş", what: "Giriş, listeleme ve randevu kaydı birkaç dakikada doğrulandı.", why: "Küçük ama kritik yolları kapsayan test, ikinci bir çökme riskini azalttı." }] },
  { id: "kvkk", title: "Karar 3: KVKK", scene: "Kök neden için log paylaşman gerekiyor. Logda hasta adları var (hepsi uydurma).",
    hint: "Hatayı çözmek için kişinin kim olduğunu bilmek gerekli mi?",
    ask: "Ekibin hatayı anlaması için logdaki hangi alanlara gerçekten ihtiyacı var?",
    options: [
      { id: "mask", ok: true, text: "Adları maskeleyip paylaş", what: "Ekip hatayı kayıt numaralarıyla inceledi.", why: "Yalnızca gerekli veri paylaşıldı; bu KVKK'nın veri minimizasyonu ilkesiyle uyumludur." },
      { id: "raw", ok: false, text: "Logu olduğu gibi ekibe at", what: "Hasta adları grup sohbetine yayıldı.", why: "Sağlık bağlamındaki kişisel veri gereksiz kişilere açıldı; bu bir KVKK ihlali riskidir." }] },
];
export const ROLES = { dev: "Geliştirici", qa: "Test uzmanı", pm: "Ürün sorumlusu" };
export const GOALS = { mimari: "Güvenli yayın", test: "Test alışkanlığı", kvkk: "Veri koruma" };
export const LEVELS = { new: "Yeni başladım", mid: "Biraz deneyimliyim", pro: "Deneyimliyim" };
const OPENING = { dev: "Sürümdeki son commit senin.", qa: "Sürümü dün sen onaylamıştın.", pm: "Sürüm tarihini sen vermiştin." };
export const intro = (role) => `08:00, randevu sistemi çöktü. Nöbetçi sensin. ${OPENING[role]} 300 hasta bekliyor.`;
export const ending = (picks) => picks.every((p) => p.ok)
  ? { good: true, title: "Son A: iyi", text: "08:25, sistem ayakta ve veri güvende." }
  : { good: false, title: "Son B: kötü", text: picks[2].ok ? "Sistem sonunda ayakta, ama önlenebilir riskler kesintiyi uzattı." : "Sistem ayakta ama KVKK ihlali riski doğdu." };
