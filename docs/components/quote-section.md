# QuoteSection

> A single editorial pull quote in a semantic figure with an eyebrow label and a name/role/org caption at the narrow measure — no carousel, avatars, or decorative glyphs.

**Import:** `import QuoteSection from '../sections/QuoteSection.astro';` (source: `src/sections/QuoteSection.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| id | `string` | no |
| label | `string` | no |
| quote | `string` | yes |
| name | `string` | yes |
| role | `string` | no |
| org | `string` | no |
| surface | `'paper' \| 'support-1' \| 'support-2'` | no |

## Slots

- None.

## Variants

- single quote only
- optional label, role, and org
- surface paper (default) / support-1 / support-2

## States

- resting

## Events

- None.

## Tokens

- `paper`
- `paper-raised`
- `ink`
- `muted`
- `border`
- `accent-ink`
- `accent-strong`
- `support-1-soft`
- `support-2-soft`
- `radius-card`
- `layout-section`
- `measure-prose`

## Accessibility

- Landmark section labelled "Quote"; the quotation is a real blockquote and the attribution a figcaption
- The name renders strong in ink while role/org stay muted but full-contrast body text
- Use only real, attributable quotes; a placeholder quote teaches readers to distrust the page
- surface support-1/support-2: light mode is a full-bleed support-soft band with accent-ink text (AA both modes); dark mode returns to paper with the figure as an inset paper-raised panel (accent-strong label, ink name, muted caption)
- Soft tints are the default support surface; solid support fills are small accent marks only, never bands or panels

## Use for

- One strong testimonial or press quote at the narrow reading measure
- Breaking up a long page with a single human voice
- A cool ambient band under the quote (surface support-1/support-2; soft tint surface, solid fills only as small accents)

## Avoid — use instead

- **Card** — A quoted Card with an avatar reads as a testimonial carousel; one figure here is the whole recipe.
- **StatsStrip** — Use StatsStrip for numbers; QuoteSection is for one attributed voice.

## Example

```astro
import QuoteSection from '../sections/QuoteSection.astro';
<QuoteSection surface="support-2" label="From the shop" quote="The staff picks shelf does the reading list for me — and every note says why." name="Marion L." role="Thursday fiction club member" />
```
