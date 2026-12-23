export const COLS = 6;
const hit = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
// Taşınan kutu yerinde kalır, çakışanlar aşağı itilir
export function settle(boxes, moved) {
  moved.x = Math.max(0, Math.min(COLS - moved.w, moved.x)); moved.y = Math.max(0, moved.y);
  const placed = [moved];
  for (const b of boxes.filter((x) => x !== moved).sort((a, z) => a.y - z.y || a.x - z.x)) {
    while (placed.some((p) => hit(p, b))) b.y++;
    placed.push(b);
  }
}
export function freeSpot(boxes, w, h) {
  for (let y = 0; ; y++) for (let x = 0; x <= COLS - w; x++) if (!boxes.some((b) => hit(b, { x, y, w, h }))) return { x, y };
}
