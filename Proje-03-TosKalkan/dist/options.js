"use strict";
(() => {
  // src/options.ts
  var el = (id) => document.getElementById(id);
  var ids = ["provider", "key", "model"];
  chrome.storage.local.get(ids).then((s) => ids.forEach((i) => s[i] && (el(i).value = String(s[i]))));
  el("save").onclick = async () => {
    await chrome.storage.local.set(Object.fromEntries(ids.map((i) => [i, el(i).value.trim()])));
    el("s").textContent = "Kaydedildi.";
  };
})();
