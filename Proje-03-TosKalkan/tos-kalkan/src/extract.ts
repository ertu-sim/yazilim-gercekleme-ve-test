export type Page = { text: string; references: string[]; removed: number };

const rgb = (c: string) => c.replace(/\s/g, "");
function background(el: Element, win: Window): string {
  for (let e: Element | null = el; e; e = e.parentElement) {
    const c = rgb(win.getComputedStyle(e).backgroundColor);
    if (c && c !== "transparent" && c !== "rgba(0,0,0,0)") return c;
  }
  return "rgb(255,255,255)";
}
function hidden(el: Element, win: Window) {
  const s = win.getComputedStyle(el);
  return el.hasAttribute("hidden") || s.display === "none" || s.visibility === "hidden" || s.opacity === "0" ||
    parseFloat(s.fontSize) < 2 || parseFloat(s.textIndent) < -999 ||
    (/absolute|fixed/.test(s.position) && (parseFloat(s.left) < -999 || parseFloat(s.top) < -999));
}
export function extract(root: HTMLElement): Page {
  const win = root.ownerDocument.defaultView!;
  let removed = 0;
  const walk = (el: Element): string => {
    if (/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|SVG|IFRAME|NAV)$/i.test(el.tagName)) return "";
    if (hidden(el, win)) { removed++; return ""; }
    const color = rgb(win.getComputedStyle(el).color);
    const invisibleInk = color === "rgba(0,0,0,0)" || color === "transparent" || (color !== "" && color === background(el, win));
    let out = "";
    for (const n of el.childNodes) {
      if (n.nodeType === 1) out += walk(n as Element);
      else if (n.nodeType === 3 && !invisibleInk) out += n.textContent;
      else if (n.nodeType === 3 && n.textContent?.trim()) removed++;
    }
    return /^(P|DIV|LI|H\d|SECTION|ARTICLE|TR|BR)$/.test(el.tagName) ? `${out}\n` : out;
  };
  const text = walk(root).replace(/[\u200B-\u200F\u2060\uFEFF]/g, "").replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
  const references = [...root.querySelectorAll("a[href]")].map((a) => a.textContent?.trim() ?? "")
    .filter((t) => /policy|terms|agreement|politika|koşul|sözleşme|aydınlatma/i.test(t));
  return { text, references: [...new Set(references)].slice(0, 10), removed };
}
