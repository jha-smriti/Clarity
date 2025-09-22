# Clarity Manual Test Checklist (Week 1 Baseline)

## Environments
- Chrome Stable (latest)
- Chrome Canary (for built-in AI experimental flags)

## Pre-Setup
- Load unpacked extension.
- Pin extension icon.

## Scenarios
1. Summarize a news article
   - Navigate to a long article (e.g., CNN, BBC).
   - Open popup, Summarize -> Run.
   - Expect ~3-6 sentences (heuristic fallback if AI not available).
2. Summarize Wikipedia page
   - Large structured content.
   - Ensure extraction grabs main text not nav elements.
3. Simplify dense technical blog
   - Expect truncated / simplified sentences (heuristic fallback).
4. Ask mode default question
   - Without typing a question, uses default prompt.
5. Ask specific question about selected paragraph
   - Select paragraph, run Ask with custom question.
6. No text page (e.g., webapp dashboard)
   - Expect error message: No readable text detected.
7. Very long page (>50k chars)
   - Ensure no crash; fallback still returns early sentences.
8. Context menu actions
   - Right-click page -> Clarity: Summarize Page works.
9. Keyboard shortcuts
   - Ctrl+Shift+S triggers summary (validate via session storage if needed).
10. Accessibility
   - Tab through controls; focus ring visible.
   - Screen reader announces tabs and selected state.
11. Dark mode contrast
   - Run WCAG contrast quick check (aim AA for text > 12px).
12. API unavailable
   - Force simulate by disabling experimental flags; fallback heuristics still produce output.

## Logging / Diagnostics
- Check console (popup + service worker) for errors.

## Performance Notes
- Summarize heuristic under 50ms for ~10k chars.
- Avoid blocking UI thread: future improvement streaming.

## Future Automated Tests (Roadmap)
- Unit test text extraction scoring.
- Integration test message flow popup -> background -> content script.
