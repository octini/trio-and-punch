# Badge

> A small pill that marks a tag, count, or short status next to a label, never as a control.

**Import:** `import Badge from '../components/ui/Badge.astro';` (source: `src/components/ui/Badge.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| variant | `BadgeVariant` | no |
| icon | `IconName` | no |
| class | `string` | no |

## Slots

- `default`

## Variants

- accent
- neutral (default)
- outline
- support-1
- support-2

## States

- resting

## Events

- None.

## Tokens

- `accent-soft`
- `accent-strong`
- `accent-ink`
- `ink`
- `muted`
- `support-1-soft`
- `support-2-soft`
- `radius-pill`

## Accessibility

- Non-interactive span; do not put a button or link inside it
- Text remains readable without colour: the label or count carries the meaning
- Punch by default; wrap in data-voice="quiet" for hairlines and no shadow
- support-1/support-2 variants are ambient cool tags: accent-ink text on the light support tints passes AA in both modes
- Solid support-1/support-2 fills are reserved for small accent marks (seals, dots, compact icon chips); soft tints are the default support surface

## Use for

- Tags and categories
- Counts beside a label
- Short status emphasis paired with text
- Ambient cool tags (support-1/support-2) for secondary labelling

## Avoid — use instead

- **Button** — A Badge cannot be activated; use Button for any action.
- **Toast** — Use Toast for transient confirmations, Badge for persistent labels in place.

## Example

```astro
import Badge from '../components/ui/Badge.astro';
<Badge variant="accent" icon="check">In stock</Badge>
<Badge variant="support-1" icon="tray">Fiction</Badge>
<Badge variant="support-2">In stock</Badge>
```
