# Select

> A labelled native dropdown for choosing one value from a fixed option set, with the same help and error contract as Input. The optional `placeholder` prop renders one leading empty-value option (never disabled, never a second manual empty option): a required Select stays invalid until a real choice, an optional Select stays clearable.

**Import:** `import Select from '../components/ui/Select.astro';` (source: `src/components/ui/Select.astro`)

## Props

| Prop | Type | Required |
| --- | --- | --- |
| label | `string` | yes |
| name | `string` | yes |
| id | `string` | no |
| options | `Option[]` | yes |
| placeholder | `string` | no |
| value | `string` | no |
| required | `boolean` | no |
| disabled | `boolean` | no |
| help | `string` | no |
| error | `string` | no |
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

## States

- hover
- focus-visible
- disabled
- error

## Events

- None.

## Tokens

- `ink`
- `muted`
- `paper`
- `border`
- `accent-strong`
- `status-error-strong`
- `radius-card`

## Accessibility

- Visible persistent label tied by for/id; native select keeps full keyboard support (arrows, type-ahead)
- Error sets aria-invalid and aria-describedby; help links the same way
- Error border and text use status-error-strong; asterisk and focus ring stay accent-strong

## Use for

- Fixed choice sets such as sort order, size, or region
- A choice that must start empty: pass `placeholder` instead of prepending a manual empty option

## Avoid — use instead

- **Input** — Use Input for free text the reader has to type.
- **Menu** — Use Menu to run actions; Select submits a value with the form.

## Example

```astro
import Select from '../components/ui/Select.astro';
<Select label="Sort by" name="sort" placeholder="Choose a sort order" options={[{ value: 'newest', label: 'Newest first' }, { value: 'name', label: 'Name, A to Z' }]} />
```
