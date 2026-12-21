# PADsolv — Design tokens

Source of truth: `src/config/site.ts` → `colors` (exposed as `--g-*` CSS variables and Tailwind `@theme` classes).
Never write hex values in components or page CSS. Use `var(--g-…)` or the Tailwind class.

## Rule
One dark green only: `dark` (#0B3B30). No other dark shade.

## Tokens
| Token | Value | Use |
|---|---|---|
| dark | #0B3B30 | Dark heroes (/contact, /work), stat card, stats strip, homepage Contact, "Coming soon" band, dark header (scrolled rgba(11,59,48,.85) + blur), mobile menu on dark pages, dark footer, text of white CTA on dark |
| brand | #0F6E56 | Buttons, eyebrows, links, icons, focus ring, theme-color |
| brandHover | #0C5C48 | Primary button hover |
| mint | #9FE3CF | Accents on dark only (incl. focus ring on dark) |
| light | #F7FAF8 | Page background |
| tint | #E1F5EE | Secondary buttons, pills, white-CTA hover |
| tintFooter | #DCF0E7 | Light footer; light gradients |
| tintSoft | #EDF7F2 | Light hero gradients, page closings |
| white | #FFFFFF | Cards, white CTA on dark |
| heading | #14181A | Headings |
| body | #5B6B66 | Body text |
| meta | #71807B | Meta text |
| border | #D8E0DC | Card borders |
| divider | rgba(15,110,86,.15–.28) | Divider lines |
| on dark text | rgba(255,255,255,.60–.78) | Body text on dark |

## Retired (do not use)
#0A4D3C, #0C3B30, #34D399, #FAFAFA, #F3F8F5, #15201C, #5A675F

## Logo
"PAD" always white or black; "solv" always `brand` green.

## Accessibility
All text/background pairs above meet WCAG AA.
