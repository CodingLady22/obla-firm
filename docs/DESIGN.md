# Design

Direction: **modern and corporate**, in blue, gold and white. Calm, confident and easy to scan. Think of a well-made annual report, not a sales page.

The logo has not arrived. The exact shades below are our choice. When it arrives, match blue and gold to it and re-check contrast.

## Colours

| Token | Hex | Use |
|---|---|---|
| `navy` | `#0B2A4A` | Header, footer, headings, main buttons |
| `blue` | `#1D5A96` | Links, focus rings, hover |
| `gold` | `#C9A24A` | Thin rules, accents, text **on navy only** |
| `gold-dark` | `#7D5D14` | Small gold text on white |
| `slate` | `#4A5A6B` | Secondary text |
| `mist` | `#F3F6FA` | Alternate section background |
| `white` | `#FFFFFF` | Main background |

Contrast: `gold` on white is only 2.4:1, so never use it for text there. `gold` on navy is 6.1:1 and `gold-dark` on white is 6.1:1, so both pass WCAG AA.

Use gold sparingly, roughly one accent per section.

## Type

- Headings: Source Serif 4, weight 600. Body and UI: Source Sans 3. Load both from `@fontsource`, so nothing is requested from Google.
- Body text 17-18px, line height 1.6, maximum line length about 70 characters.
- Sentence case for headings. No all-caps paragraphs.

## Layout

- Maximum width 1200px. Generous white space. Square or slightly rounded corners (4px at most).
- Left-align text. Separate items with thin lines rather than boxes and shadows.
- Practice areas: a two-column ruled list on desktop, one column on mobile.
- Team: a portrait grid in one consistent crop (4:5). The Managing Partner comes first and larger.

## Avoid

Stock photos of gavels, scales or handshakes. Gradients, glass effects, emoji icons, counters ("500+ cases"), carousels, autoplay video, scroll animations.

With no office photos coming, the hero should work with type, colour and thin gold lines alone.

## Accessibility

WCAG 2.2 AA. Visible focus on everything interactive, labels on all fields, errors linked to their fields, a skip link, touch targets of at least 44px, `prefers-reduced-motion` respected.
