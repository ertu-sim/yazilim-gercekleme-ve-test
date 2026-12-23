"use strict";
(() => {
  // src/render.ts
  var node = (tag, text = "", cls = "") => Object.assign(document.createElement(tag), { textContent: text, className: cls });
  var LEVEL = { low: "D\xFC\u015F\xFCk", medium: "Orta", high: "Y\xFCksek", uncertain: "Belirsiz" };
  var card = (c) => {
    const a = node("article", "", c.severity);
    a.append(
      node("h3", `${c.category} (${{ low: "d\xFC\u015F\xFCk", medium: "orta", high: "y\xFCksek" }[c.severity]})`),
      node("p", c.plain_turkish_explanation),
      node("blockquote", c.exact_quote),
      node("small", c.quote_verified ? `Al\u0131nt\u0131 do\u011Fruland\u0131, kaynak: ${c.source}` : "Do\u011Frulanamad\u0131: bu c\xFCmle sayfada yok"),
      node("p", c.actionable_warning)
    );
    return a;
  };
  function render(out2, r) {
    const unsure = r.risk_level === "uncertain";
    out2.replaceChildren(node("h2", unsure ? "Kesin konu\u015Fmak m\xFCmk\xFCn de\u011Fil" : `Risk puan\u0131: ${r.overall_risk_score}/100 (${LEVEL[r.risk_level]})`), node("p", r.mode));
    if (unsure && r.risky_clauses.length) out2.append(node("p", `Yaln\u0131zca bulunan maddelere g\xF6re k\u0131smi puan: ${r.overall_risk_score}/100`));
    r.confidence_notes.forEach((n) => out2.append(node("p", n, "note")));
    r.risky_clauses.forEach((c) => out2.append(card(c)));
    if (r.unverified.length) {
      const d = node("details");
      d.append(node("summary", "Do\u011Frulanamayan iddialar (puana kat\u0131lmad\u0131)"), ...r.unverified.map(card));
      out2.append(d);
    }
  }

  // src/panel.ts
  var out = document.getElementById("out");
  var go = document.getElementById("go");
  go.onclick = async () => {
    go.disabled = true;
    out.textContent = "Analiz ediliyor";
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      const target = { tabId: tab.id };
      await chrome.scripting.executeScript({ target, files: ["content.js"] });
      const [{ result }] = await chrome.scripting.executeScript({ target, func: () => globalThis.__tosExtract() });
      const report = await chrome.runtime.sendMessage({ type: "analyze", page: result });
      if (report.error) throw new Error(report.error);
      render(out, report);
    } catch (e) {
      out.textContent = `Sayfa okunamad\u0131. Ara\xE7 \xE7ubu\u011Fundaki uzant\u0131 simgesine yeniden t\u0131klay\u0131p deneyin. (${e.message})`;
    } finally {
      go.disabled = false;
    }
  };
})();
