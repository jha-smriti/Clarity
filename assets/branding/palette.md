# Clarity Brand Palette

Semantic-first color system (avoid using raw hex codes in code comments; map to tokens):

| Token | Hex | Usage |
|-------|------|-------|
| background | #0F1115 | App/popup background |
| panel | #1C2129 | Cards, panels, elevated surfaces |
| accent | #5C8DF6 | Primary action buttons, focus highlights |
| accent-soft | #2C4472 | Selected tab backgrounds, subtle emphasis |
| text | #F5F7FA | Primary text |
| text-dim | #B5BCC6 | Secondary / meta text |
| border | #2A313B | Dividers, outlines |
| danger | #FF6B6B | Error states |
| focus-ring | #FFEE88 | High-contrast focus outline |

## Contrast Notes
- accent (#5C8DF6) on background (#0F1115) passes WCAG AA for normal text (ratio > 4.5:1).
- text-dim (#B5BCC6) on background (#0F1115) ~4.6:1; acceptable for secondary metadata.
- Ensure body text never uses text-dim for paragraphs > 20 words.

## Motion & Accessibility
- Keep animations under 150ms and offer reduce-motion future flag.
- Avoid color-only status indicators; pair with icons or text.

## Typography (Suggested)
- System UI stack: system-ui, -apple-system, 'Segoe UI', Roboto, Ubuntu, sans-serif
- Weight map: 600 for primary action, 500 headings, 400 body.

## Icon Shape Language
- Rounded corners (10–12px radius) to reduce visual harshness.
- Concentric layering motif symbolizes "peeling back complexity".

## Naming Conventions
Prefer CSS variable names: --bg, --panel, --accent, --accent-soft, --text, --text-dim, --border, --danger, --focus.
