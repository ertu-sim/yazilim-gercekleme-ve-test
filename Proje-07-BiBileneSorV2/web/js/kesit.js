// "2:30" ya da "1:02:30" metnini saniyeye çevirir; geçersizse null
function saniye(m) {
  if (!/^\s*(\d+:)?([0-5]?\d:)?[0-5]?\d\s*$/.test(m)) return null;
  return m.trim().split(":").reduce((t, p) => t * 60 + Number(p), 0);
}
const sure = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
function kesitAdresi(id, k) {
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0` + (k ? `&start=${k[0]}&end=${k[1]}` : "");
}
if (typeof module !== "undefined") module.exports = {saniye, sure, kesitAdresi};
