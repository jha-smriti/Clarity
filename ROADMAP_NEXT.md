# Clarity Roadmap (Weeks 2-6 Detailed)

## Week 2 (Feature Expansion)
- Replace heuristic stubs with actual Chrome built-in AI API calls once documented.
- Add streaming / incremental result rendering (if API supports events).
- Implement chunking for >30k char pages: segment, summarize each, meta-summarize.
- Persist last 5 results in chrome.storage.local (with timestamp + mode).
- Add setting: Simplification level (basic | moderate | aggressive) -> pass to rewriter.

## Week 3 (UI Polish & Accessibility)
- Introduce sidebar (toggle between popup <-> side panel) using chrome.sidePanel API if available.
- Add calming theme variants (low contrast vs high contrast toggle).
- ARIA improvements: role=tab + panels, announce status updates with polite/live regions.
- Add skeleton loaders + progress dots for multi-chunk summarization.
- Add word/char counters in output.

## Week 4 (Testing & Perf)
- Implement automated extraction tests with sample HTML fixtures (Node + JSDOM or Web Test Runner).
- Add linting (ESLint) + formatting (Prettier) config.
- Measure memory impact vs baseline (Chrome Task Manager) target <10MB idle.
- Optimize content script: lazy compute only when requested.

## Week 5 (Submission Assets)
- Draft final README sections: Architecture Diagram (ASCII + optional image), Privacy Model, Accessibility Statement.
- Record demo: scenario flow (Summarize -> Simplify -> Ask) on 2 sites.
- Create marketing one-liner + tagline.
- Prepare Devpost sections mapping to problem/solution/story.

## Week 6 (Final Polish)
- Code audit for unused permissions (principle of least privilege).
- Add version bump to 1.0.0-rc.1.
- Final QA matrix run + sign-off checklist.
- Package zip (exclude tests/unused assets) using build script.

## Stretch / Post-Submission
- Translator integration (multi-language simplification) once API stable.
- Image/chart description via multimodal model.
- Personal reading profile (stores user comprehension preferences locally).
- Offline model fallback (WebNN/WebGPU) if built-in AI not present.

## Risk Mitigation
- If built-in AI APIs delayed: integrate local lightweight WASM summarizer (e.g., distilled model) as contingency.
- If performance issues with large pages: progressive summarization pipeline.

## Success Metrics (Initial)
- Time-to-first-summary < 2s (on-device with built-in AI) for <10k chars.
- User perceived helpfulness (qual feedback) >= 80% positive in pilot.
- Extension memory overhead < 15MB resident.
