// background.js (service worker)
// Handles context menus, keyboard commands, messaging heavy operations
import { clarityAI } from './aiClient.js';

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({ id: 'clarity_summarize', title: 'Clarity: Summarize Page', contexts: ['page'] });
  chrome.contextMenus.create({ id: 'clarity_simplify', title: 'Clarity: Simplify Page', contexts: ['page'] });
  chrome.contextMenus.create({ id: 'clarity_explain', title: 'Clarity: Explain Selection', contexts: ['selection'] });
});

async function getPageText(tabId) {
  await chrome.scripting.executeScript({ target: { tabId }, files: ['src/contentScript.js'] });
  return new Promise((resolve) => {
    chrome.tabs.sendMessage(tabId, { type: 'clarity:getText' }, (resp) => {
      resolve(resp?.text || '');
    });
  });
}

async function runAction(tabId, action, extra) {
  const text = await getPageText(tabId);
  let result = '';
  if (!text) return 'No readable text found.';
  if (action === 'summarize') result = await clarityAI.summarize(text);
  else if (action === 'simplify') result = await clarityAI.rewriteSimple(text, extra?.level || 'basic');
  else if (action === 'explain') result = await clarityAI.ask(text, extra?.question || 'What is this about?');
  await pushHistory({ mode: action, level: extra?.level, output: result, ts: Date.now() });
  return result;
}

async function pushHistory(entry) {
  try {
    const stored = await chrome.storage.local.get(['history']);
    const history = stored.history || [];
    history.unshift({ ...entry, excerpt: entry.output.slice(0,160) });
    const truncated = history.slice(0,5);
    await chrome.storage.local.set({ history: truncated });
  } catch (e) {
    console.warn('History store failed', e);
  }
}

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (!tab?.id) return;
  let mode = null;
  if (info.menuItemId === 'clarity_summarize') mode = 'summarize';
  else if (info.menuItemId === 'clarity_simplify') mode = 'simplify';
  else if (info.menuItemId === 'clarity_explain') mode = 'explain';
  if (!mode) return;
  const out = await runAction(tab.id, mode, { question: info.selectionText ? 'Explain this selection' : undefined });
  chrome.tabs.sendMessage(tab.id, { type: 'clarity:result', mode, output: out });
});

chrome.commands.onCommand.addListener(async (command) => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return;
  if (command === 'clarity_summarize') {
    const out = await runAction(tab.id, 'summarize');
    chrome.storage.session.set({ lastResult: out });
  } else if (command === 'clarity_simplify') {
    const out = await runAction(tab.id, 'simplify', { level: 'basic' });
    chrome.storage.session.set({ lastResult: out });
  }
});

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  (async () => {
    if (msg?.type === 'clarity:run') {
      const tabId = msg.tabId;
      const { mode, question, level } = msg;
      const output = await runAction(tabId, mode, { question, level });
      sendResponse({ ok: true, output });
    } else if (msg?.type === 'clarity:getHistory') {
      const stored = await chrome.storage.local.get(['history']);
      sendResponse({ ok: true, history: stored.history || [] });
    }
  })();
  return true;
});
