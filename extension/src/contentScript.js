// Clarity Content Script
// Responsibilities: extract readable text, respond to runtime messages with page or selection text.

function getReadableText() {
  // If user highlighted some text, prioritize that
  const selection = window.getSelection();
  if (selection && selection.toString().trim().length > 40) {
    return selection.toString().trim();
  }

  // Basic extraction heuristic: prefer article, main, then body
  const candidates = [];
  const article = document.querySelector('article');
  if (article) candidates.push(article);
  const main = document.querySelector('main');
  if (main) candidates.push(main);
  candidates.push(document.body);

  let bestText = '';
  let bestScore = 0;
  for (const el of candidates) {
    if (!el) continue;
    const text = el.innerText || '';
    const cleaned = text.replace(/\s+/g,' ').trim();
    const length = cleaned.length;
    // Score: prefer mid-length (not extremely short) & has punctuation density
    const punct = (cleaned.match(/[\.\?\!]/g) || []).length;
    const density = punct / Math.max(length,1);
    const score = length * (0.8 + Math.min(density*200, 0.4));
    if (score > bestScore) { bestScore = score; bestText = cleaned; }
  }

  return bestText;
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg?.type === 'clarity:getText') {
    try {
      const text = getReadableText();
      sendResponse({ ok: true, text });
    } catch (e) {
      sendResponse({ ok: false, error: e.message });
    }
    return true; // async
  }
});
