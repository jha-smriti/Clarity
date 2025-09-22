# Store & Submission Assets Guide

## Chrome Web Store (Planned Week 5)

### Required / Recommended Assets
| Asset | Purpose | Spec |
|-------|---------|------|
| Icon PNGs | Extension listing + browser surfaces | 16 / 32 / 48 / 128 (already generated) |
| Large icon (source) | Future scaling / marketing | 256 / 512 |
| Screenshots (3–5) | Demonstrate features | 1280×800 (preferred) or 640×400 |
| Promo small (optional) | Store promotional slot | 440×280 PNG |
| Promo large (optional) | Store promotional slot | 920×680 PNG |
| Hero banner (optional external) | Devpost / README | 1280×640 (hero-banner.svg/png) |

### Suggested Screenshot Set
1. Summarize Mode – before/after focus on key points.
2. Simplify Mode – show level selector (Aggressive) vs original paragraph.
3. Ask Mode – user question + AI answer.
4. Privacy Emphasis – on-device badge / statement.
5. Long Article Handling – chunked summary indicator (if UI added later).

### Style Guidelines
- Consistent dark backdrop; avoid overly saturated gradients outside brand palette.
- Use same Chrome page (news/Wikipedia) where legally permissible; anonymize personal data.
- Keep explanatory overlays minimal (short captions at bottom, semi-transparent panel #0F1115 80%).

### Copy Guidelines
Short listing tagline ideas:
- "Understand the web faster. Privately."
- "One-click clarity for dense pages."
- "Summarize, simplify, and query any article—on your device."

### Privacy Statement (Draft Snippet)
"Clarity performs all language processing locally using Chrome's built-in on-device AI capabilities. No page content is transmitted to external servers. History is stored only in your browser and never leaves your machine."

### Checklist Prior to Packaging
- [ ] All icons generated and referenced correctly in manifest
- [ ] No unused permissions in `manifest.json`
- [ ] README updated with final feature set
- [ ] Screenshots at correct resolution & compression (<400KB each)
- [ ] Promo images (if used) optimized (<500KB)
- [ ] Version bumped (e.g., 0.3.0 -> 1.0.0-rc.1)
- [ ] Manual accessibility audit (keyboard + screen reader labels)
- [ ] Test on at least: news site, blog, docs, very long article
- [ ] Zip excludes dev tooling (node_modules not required for runtime)

### Packaging Command (Manual)
Chrome expects raw folder zipped:
- Right-click `extension/` directory → compress (ensure `assets/` icons included).
- Validate resulting archive size (<10MB typical for this project).

### Future Enhancements for Store Page
- Animated GIF showing mode switching (under 3MB)
- Localization for listing (EN + additional languages once Translator API integrated)

---
Maintained: Week 5 owner. Update after implementing streaming or personalization features.
