// aiClient.js
// Abstraction over Chrome built-in AI experimental APIs (pseudo until official API names confirmed)
// Provides: summarize(text), rewriteSimple(text, level='basic'), ask(text, question)

export class ClarityAIClient {
  constructor() {
    this.support = this.detectSupport();
  }

  detectSupport() {
    // Placeholder feature detection. Adjust with real API namespaces when available.
    return {
      summarizer: !!(globalThis.chrome?.ai?.summarizer),
      rewriter: !!(globalThis.chrome?.ai?.rewriter),
      prompt: !!(globalThis.chrome?.ai?.prompt)
    };
  }

  async summarize(text) {
    if (text.length > 15000) {
      return this.chunkedSummarize(text);
    }
    if (this.support.summarizer) {
      try {
        return await chrome.ai.summarizer.summarize({ text });
      } catch (e) {
        console.warn('Summarizer API error, falling back', e);
      }
    }
    return this.localHeuristicSummary(text);
  }

  async rewriteSimple(text, level = 'basic') {
    const lvl = ['basic','moderate','aggressive'].includes(level) ? level : 'basic';
    if (this.support.rewriter) {
      try {
        // Anticipated future API signature – adjust once official
        return await chrome.ai.rewriter.rewrite({ text, level: lvl });
      } catch (e) {
        console.warn('Rewriter API error, fallback', e);
      }
    }
    return this.localSimplify(text, lvl);
  }

  async ask(context, question) {
    // Limit context size: select salient sentences containing keywords first
    const MAX_CHARS = 8000; // safeguard
    if (context.length > MAX_CHARS) {
      const sentences = context.split(/(?<=[.!?])\s+/);
      const keywords = [...new Set(question.toLowerCase().split(/\W+/).filter(w=>w.length>3))];
      const scored = sentences.map(s => {
        const lower = s.toLowerCase();
        let hits = 0; keywords.forEach(k => { if (lower.includes(k)) hits++; });
        // simple importance heuristic: punctuation + length factor
        const punct = (s.match(/[,:;]/g)||[]).length;
        const score = hits * 5 + punct + Math.min(s.length/80,2);
        return { s, score };
      }).sort((a,b)=>b.score-a.score).slice(0, Math.min(40, sentences.length));
      const reduced = scored.map(o=>o.s).join(' ');
      context = reduced.slice(0, MAX_CHARS);
    }
    if (this.support.prompt) {
      try {
        return await chrome.ai.prompt.complete({ prompt: `Context:\n${context}\n\nQuestion: ${question}\nAnswer:`, maxTokens: 256 });
      } catch (e) {
        console.warn('Prompt API error, fallback', e);
      }
    }
    return this.localQA(context, question);
  }

  // --- Fallback heuristics (non-AI) to keep UX functional if APIs not available ---
  localHeuristicSummary(text) {
    const sentences = text.split(/(?<=[.!?])\s+/).slice(0,6);
    return sentences.join(' ');
  }

  async chunkedSummarize(text) {
    // Split into ~4000 char chunks on sentence boundaries
    const sentences = text.split(/(?<=[.!?])\s+/);
    const chunks = [];
    let current = '';
    for (const s of sentences) {
      if ((current + ' ' + s).length > 4000 && current) {
        chunks.push(current.trim());
        current = s;
      } else {
        current += (current ? ' ' : '') + s;
      }
    }
    if (current) chunks.push(current.trim());

    const partialSummaries = [];
    for (const c of chunks) {
      if (this.support.summarizer) {
        try {
          const part = await chrome.ai.summarizer.summarize({ text: c });
          partialSummaries.push(part);
          continue;
        } catch (e) {
          console.warn('Chunk summarizer error, fallback chunk', e);
        }
      }
      partialSummaries.push(this.localHeuristicSummary(c));
    }
    // Meta-summarize combined partials
    const metaSource = partialSummaries.join(' ');
    return this.localHeuristicSummary(metaSource);
  }

  localSimplify(text, level='basic') {
    // Heuristic simplification tiers
    const sentences = text.split(/(?<=[.!?])\s+/);
    const maxOut = level === 'aggressive' ? 6 : level === 'moderate' ? 7 : 8;
    const maxLen = level === 'aggressive' ? 120 : level === 'moderate' ? 150 : 180;
    return sentences.map(s => {
      let t = s
        // remove long parenthetical clauses
        .replace(/\([^)]{8,}\)/g,'')
        // collapse multiple commas for aggressive mode
        .replace(level==='aggressive' ? /,/g : /(^$)/,'')
        .trim();
      if (t.length > maxLen) t = t.slice(0, maxLen - 1) + '…';
      // Basic vocab simplifications (very naive)
      if (level !== 'basic') {
        t = t.replace(/utilize/gi,'use')
             .replace(/approximately/gi,'about')
             .replace(/commence/gi,'start')
             .replace(/terminate/gi,'end')
             .replace(/individuals?/gi,'people');
      }
      return t;
    }).filter(Boolean).slice(0, maxOut).join(' ');
  }

  localQA(context, question) {
    const lower = question.toLowerCase();
    // naive keyword sentence retrieval
    const sentences = context.split(/(?<=[.!?])\s+/);
    const scored = sentences.map(s => {
      const words = lower.split(/\W+/).filter(Boolean);
      let hits = 0; words.forEach(w => { if (s.toLowerCase().includes(w)) hits++; });
      return { s, hits };
    }).sort((a,b)=>b.hits-a.hits).slice(0,3).map(o=>o.s).join(' ');
    return `Approximate answer (offline fallback): ${scored}`;
  }
}

export const clarityAI = new ClarityAIClient();
