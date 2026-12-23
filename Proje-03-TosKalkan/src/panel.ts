import { render } from "./render";
const out = document.getElementById("out")!, go = document.getElementById("go") as HTMLButtonElement;
go.onclick = async () => {
  go.disabled = true; out.textContent = "Analiz ediliyor";
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const target = { tabId: tab.id! };
    await chrome.scripting.executeScript({ target, files: ["content.js"] });
    const [{ result }] = await chrome.scripting.executeScript({ target, func: () => (globalThis as any).__tosExtract() });
    const report = await chrome.runtime.sendMessage({ type: "analyze", page: result });
    if (report.error) throw new Error(report.error);
    render(out, report);
  } catch (e) {
    out.textContent = `Sayfa okunamadı. Araç çubuğundaki uzantı simgesine yeniden tıklayıp deneyin. (${(e as Error).message})`;
  } finally { go.disabled = false; }
};
