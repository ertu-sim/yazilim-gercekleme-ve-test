import { analyze } from "./analyze";
import { callLlm, type Settings } from "./llm";

chrome.action.onClicked.addListener((tab) => { if (tab.id) chrome.sidePanel.open({ tabId: tab.id }); });
chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  if (sender.id !== chrome.runtime.id || msg?.type !== "analyze") return;
  (async () => {
    const s = (await chrome.storage.local.get(["provider", "key", "model"])) as Settings;
    const live = s.provider && s.provider !== "mock" && s.key && s.model;
    reply(await analyze(msg.page, live ? (t) => callLlm(s, t) : undefined, live ? `LLM: ${s.provider} / ${s.model}` : undefined));
  })().catch((e) => reply({ error: e.message }));
  return true;
});
