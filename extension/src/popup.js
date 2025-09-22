import { clarityAI } from './aiClient.js';

const tabs = Array.from(document.querySelectorAll('nav.modes button'));
const runBtn = document.getElementById('runBtn');
const outputEl = document.getElementById('output');
const statusEl = document.getElementById('status');
const copyBtn = document.getElementById('copyBtn');
const questionInput = document.getElementById('questionInput');
const simplifyLevelWrap = document.getElementById('simplifyLevelWrap');
const simplifyLevelSelect = document.getElementById('simplifyLevel');
const historyList = document.getElementById('historyList');
const historyPanel = document.getElementById('historyPanel');

let currentMode = 'summarize';

function setMode(mode) {
  currentMode = mode;
  tabs.forEach(t => t.setAttribute('aria-selected', t.dataset.mode === mode));
  questionInput.hidden = mode !== 'explain';
  simplifyLevelWrap.hidden = mode !== 'simplify';
  statusEl.textContent = '';
  outputEl.textContent = '';
  copyBtn.disabled = true;
}

tabs.forEach(btn => btn.addEventListener('click', () => setMode(btn.dataset.mode)));

async function getActiveTabId() {
  return new Promise(resolve => {
    chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
      resolve(tabs[0]?.id);
    });
  });
}

async function fetchPageText(tabId) {
  await chrome.scripting.executeScript({ target: { tabId }, files: ['src/contentScript.js'] });
  return new Promise(res => {
    chrome.tabs.sendMessage(tabId, { type: 'clarity:getText' }, resp => res(resp?.text || ''));
  });
}

runBtn.addEventListener('click', async () => {
  const tabId = await getActiveTabId();
  if (!tabId) return;
  statusEl.textContent = 'Working…';
  runBtn.disabled = true;
  try {
    const pageText = await fetchPageText(tabId);
    if (!pageText) throw new Error('No readable text detected on this page.');
    let result = '';
    if (currentMode === 'summarize') result = await clarityAI.summarize(pageText);
    else if (currentMode === 'simplify') {
      const level = simplifyLevelSelect.value;
      result = await clarityAI.rewriteSimple(pageText, level);
    }
    else if (currentMode === 'explain') {
      const q = (questionInput.value || '').trim() || 'Explain the main idea.';
      result = await clarityAI.ask(pageText, q);
    }
    outputEl.textContent = result;
    copyBtn.disabled = !result;
    statusEl.textContent = 'Done';
  } catch (e) {
    statusEl.textContent = 'Error: ' + e.message;
  } finally {
    runBtn.disabled = false;
  }
});

copyBtn.addEventListener('click', async () => {
  const text = outputEl.textContent;
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    statusEl.textContent = 'Copied';
  } catch (e) {
    statusEl.textContent = 'Copy failed';
  }
});

async function loadHistory() {
  return new Promise(res => {
    chrome.runtime.sendMessage({ type: 'clarity:getHistory' }, (resp) => {
      if (!resp?.ok) return res([]);
      res(resp.history || []);
    });
  });
}

function renderHistory(items) {
  historyList.innerHTML = '';
  items.forEach((h, idx) => {
    const li = document.createElement('li');
    li.style.border = '1px solid var(--border)';
    li.style.padding = '6px 8px';
    li.style.borderRadius = '8px';
    li.style.background = 'var(--panel)';
    const time = new Date(h.ts).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
    const meta = `${h.mode}${h.level?'/'+h.level:''}`;
    li.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
      <strong style="font-size:11px;letter-spacing:.5px">${meta}</strong>
      <span style="font-size:10px;color:var(--text-dim)">${time}</span>
    </div>
    <div style="margin-top:4px;line-height:1.3">${escapeHtml(h.excerpt)}${h.output.length>160?'…':''}</div>
    <div style="margin-top:4px;display:flex;gap:6px;">
      <button data-idx="${idx}" class="copyHist" style="flex:1;padding:4px 6px;border-radius:6px;border:1px solid var(--border);background:var(--accent-soft);color:var(--text);font-size:11px;cursor:pointer">Copy</button>
      <button data-idx="${idx}" class="loadHist" style="flex:1;padding:4px 6px;border-radius:6px;border:1px solid var(--border);background:var(--panel);color:var(--text-dim);font-size:11px;cursor:pointer">Load</button>
    </div>`;
    historyList.appendChild(li);
  });
  historyList.querySelectorAll('.copyHist').forEach(btn => btn.addEventListener('click', async (e) => {
    const idx = parseInt(e.currentTarget.getAttribute('data-idx')); const item = items[idx];
    if (!item) return;
    try { await navigator.clipboard.writeText(item.output); statusEl.textContent = 'Copied history item'; } catch {}
  }));
  historyList.querySelectorAll('.loadHist').forEach(btn => btn.addEventListener('click', (e) => {
    const idx = parseInt(e.currentTarget.getAttribute('data-idx')); const item = items[idx];
    if (!item) return;
    outputEl.textContent = item.output;
    copyBtn.disabled = false;
    statusEl.textContent = 'Loaded previous result';
  }));
}

function escapeHtml(s='') { return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c])); }

async function init() {
  setMode('summarize');
  const hist = await loadHistory();
  if (hist.length) {
    renderHistory(hist);
  }
  historyPanel?.addEventListener('toggle', async () => {
    if (historyPanel.open) {
      const h = await loadHistory();
      renderHistory(h);
    }
  });
}

// Startup
init();
