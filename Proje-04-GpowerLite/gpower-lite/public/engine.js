// Tek hesap motoru: bağımsız iki ortalama t testi, a priori örneklem büyüklüğü.
// Kamuya açık istatistik formüllerinden yazılmıştır; REA kanıtı DEĞİLDİR.
function erfc(x) {
  if (x < 0) return 2 - erfc(-x);
  if (x < 2.5) {
    let term = x, sum = x;
    for (let n = 1; n < 80; n++) { term *= -x * x / n; sum += term / (2 * n + 1); }
    return 1 - 2 / Math.sqrt(Math.PI) * sum;
  }
  let f = 0;
  for (let n = 80; n > 0; n--) f = (n / 2) / (x + f);
  return Math.exp(-x * x) / Math.sqrt(Math.PI) / (x + f);
}
const phi = (z) => 0.5 * erfc(-z / Math.SQRT2);
function lgamma(x) {
  let shift = 0;
  while (x < 8) { shift -= Math.log(x); x++; }
  return shift + (x - 0.5) * Math.log(x) - x + 0.5 * Math.log(2 * Math.PI) + 1 / (12 * x) - 1 / (360 * x ** 3) + 1 / (1260 * x ** 5);
}
// Merkezi olmayan t dağılımı: s = sqrt(ki-kare/df) üzerinden Simpson integrali
export function nctCdf(t, df, delta) {
  const lo = Math.max(0, 1 - 9 / Math.sqrt(df)), hi = 1 + 9 / Math.sqrt(df), n = 2000, h = (hi - lo) / n;
  const c = Math.log(2) + (df / 2) * Math.log(df / 2) - lgamma(df / 2);
  let sum = 0;
  for (let i = 0; i <= n; i++) {
    const s = lo + i * h;
    const dens = s === 0 ? (df === 1 ? Math.exp(c) : 0) : Math.exp(c + (df - 1) * Math.log(s) - df * s * s / 2);
    sum += (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * dens * phi(t * s - delta);
  }
  return sum * h / 3;
}
export function tCrit(p, df) {
  let lo = 0, hi = 1000;
  for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (nctCdf(m, df, 0) < p) lo = m; else hi = m; }
  return (lo + hi) / 2;
}
export function at(n1, { d, alpha, tails, ratio }) {
  const n2 = Math.max(2, Math.ceil(n1 * ratio - 1e-9)); // VARSAYIM: yuvarlama kuralı REA ile doğrulanmalı
  const df = n1 + n2 - 2, ncp = Math.abs(d) * Math.sqrt(n1 * n2 / (n1 + n2)), crit = tCrit(1 - alpha / tails, df);
  const power = 1 - nctCdf(crit, df, ncp) + (tails === 2 ? nctCdf(-crit, df, ncp) : 0);
  return { n1, n2, total: n1 + n2, df, ncp, tCrit: crit, actualPower: power };
}
export function sampleSize({ d, alpha = 0.05, power = 0.8, tails = 2, ratio = 1 }) {
  const p = { d: Number(d), alpha: Number(alpha), power: Number(power), tails: Number(tails), ratio: Number(ratio) };
  if (!(Math.abs(p.d) >= 0.01 && Math.abs(p.d) <= 10)) throw new Error("d mutlak değeri 0.01 ile 10 arasında olmalı");
  if (!(p.alpha > 0 && p.alpha < 0.5)) throw new Error("alpha 0 ile 0.5 arasında olmalı");
  if (!(p.power > p.alpha && p.power < 1)) throw new Error("power, alpha ile 1 arasında olmalı");
  if (p.tails !== 1 && p.tails !== 2) throw new Error("tails 1 veya 2 olmalı");
  if (!(p.ratio >= 0.1 && p.ratio <= 10)) throw new Error("ratio 0.1 ile 10 arasında olmalı");
  let lo = 1, hi = 2;
  while (at(hi, p).actualPower < p.power) { lo = hi; hi *= 2; if (hi > 1e6) throw new Error("örneklem çok büyük"); }
  while (hi - lo > 1) { const m = Math.floor((lo + hi) / 2); if (m >= 2 && at(m, p).actualPower >= p.power) hi = m; else lo = m; }
  return at(hi, p);
}
