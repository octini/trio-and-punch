# Combobox

> A type-to-filter combobox for one choice from a long known list (12 or more options), restricted to committed listed values and progressively enhanced from a native select that works without JavaScript.

**Import:** `import Combobox from '../components/ui/Combobox.astro';` (source: `src/components/ui/Combobox.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| label | `string` | yes |
| name | `string` | yes |
| options | `ComboboxOption[]` | yes |
| id | `string` | no |
| placeholder | `string` | no |
| value | `string` | no |
| required | `boolean` | no |
| disabled | `boolean` | no |
| help | `string` | no |
| error | `string` | no |
| emptyMessage | `string` | no |
| class | `string` | no |

## Slots

- None.

## Variants

- required
- disabled
- error
- help
- preset value
- placeholder
- option disabled
- custom emptyMessage

## States

- closed
- open
- active option (virtual focus)
- filtered
- no matches
- committed
- hover
- focus-visible
- disabled
- error

## Events

- native input and change events (bubbling, dispatched on the underlying native select when a value is committed or cleared)

## Tokens

- `paper`
- `paper-raised`
- `ink`
- `muted`
- `border`
- `border-hairline`
- `accent-soft`
- `accent-strong`
- `status-error-strong`
- `radius-card`
- `radius-sm`
- `shadow-soft`

## Accessibility

- Visible persistent label tied by for/id; the enhanced text input carries role=combobox with aria-expanded, aria-controls, aria-autocomplete=list, and autocomplete=off, and DOM focus stays in the input
- Virtual focus: aria-activedescendant points at the active option (removed when none); arrows wrap and skip disabled options; Enter commits the active option without submitting, or settles as leaving (exact match commits, unmatched reverts, whitespace clears) then allows native submission/validation; Escape closes first then clears; Home/End/Left/Right keep native cursor editing
- A hidden polite status announces N results available or No results, and a visible No matches row (role=presentation, non-selectable) shows when the filter matches nothing; the status is never in aria-describedby
- Committed values only: Tab/blur or clicking away (including onto a form Submit button) commits a highlighted or exactly matched option before the outside control acts, clears on empty text, and reverts unmatched text to the last committed label; IME composition never commits; a native form reset resyncs the field to the select default
- Error sets aria-invalid and aria-describedby to the error id (the error replaces help) on both the text input and the native select; required transfers to the visible input on upgrade so native validation focuses it
- Quiet hairline popup in both voices (paper-raised, hairline border, radius-card, shadow-soft), absolutely positioned so opening shifts no layout; 44px option targets; the popup and options have no transitions — the field border uses the fast motion token and collapses to none under prefers-reduced-motion: reduce; aria-selected tracks the committed option while virtual focus is styled with .is-active; modifier+arrow shortcuts are never hijacked
- No-JavaScript fallback is a real native select with the same label, options, help/error, and required rule; on upgrade the select becomes visually hidden (never display:none) and stays the form submission store

## Use for

- One choice from a long known list (12+ options) where typing to filter beats scrolling, such as a service catalogue
- A fixed-set choice that must start empty: pass placeholder so required stays invalid until a real option is committed
- A preset choice: pass value to show the matching option label in the field

## Avoid — use instead

- **Input** — Use Input for free text; Combobox accepts committed listed values only and reverts unmatched text.
- **Select** — Use Select for shorter fixed sets (five or more options); Combobox is for long lists (12+) where filtering helps.
- **Checkbox** — Use Checkbox for multi-select choices; Combobox commits exactly one value.

## Example

```astro
import Combobox from '../components/ui/Combobox.astro';
<Combobox label="Service" name="service" required placeholder="Type to filter services" help="Start typing to filter. Arrow keys move, Enter picks." options={[{ value: 'case-binding', label: 'Case binding' }, { value: 'saddle-stitch', label: 'Saddle stitch' }, { value: 'coil-binding', label: 'Coil binding — unavailable', disabled: true }]} />
```
