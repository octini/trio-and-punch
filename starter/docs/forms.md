# Forms

Quiet, native-first form controls. Every control keeps a real native
input underneath a persistent label, links help and error text with
`aria-describedby`, and marks errors with `aria-invalid` plus words —
never colour alone. This guide covers `docs/forms.md` usage for
Input, Textarea, Select, Combobox, Checkbox, RadioGroup and Switch
(seven controls).

## Choose a control

Native inputs first: never build div checkboxes or button switches.
Pick by meaning, not by looks.

| Control | Use it for |
| --- | --- |
| Input | Short text, email, number, search |
| Textarea | Long text, messages, notes |
| Select | One choice from five or more known options |
| Combobox | One choice from a long known list (12+), filterable by typing; committed values only |
| Checkbox | Multi-select, consent, confirmation — including a native indeterminate parent |
| RadioGroup | Exactly one choice from two to seven options |
| Switch | An immediate on/off setting that saves as it is toggled |

Checkbox rows are multi-select/consent/confirmation. RadioGroup is
exactly one choice from 2–7 options, grouped in a `fieldset` with a
`legend`. Switch is only for an immediate preference (auto-save
settings); if the choice is submitted with a Save button, use
Checkbox instead.

## Components

Each control gives the whole label row a minimum 44px target
(`2.75rem`): a 20px box or radio circle for Checkbox and RadioGroup,
and a 44×24 switch. The ring on focus is 2px `accent-strong`. Borders
stay quiet hairlines; errors use `status-error-strong`. When an error
is present it replaces help in `aria-describedby` and sets
`aria-invalid="true"`. The `class` prop merges onto the root element;
remaining props (`...rest`) are forwarded to the native input
(RadioGroup forwards them to its `fieldset`).

```astro
---
import Checkbox from '../components/ui/Checkbox.astro';
import RadioGroup from '../components/ui/RadioGroup.astro';
import Switch from '../components/ui/Switch.astro';
---
<Checkbox id="updates" name="updates" label="Email me a copy"
  help="We reply within two working days." />
<Checkbox id="select-all" name="select-all" label="Select all updates"
  indeterminate help="Shows two of three selected." />
<Checkbox id="privacy" name="privacy" label="Confirm the privacy note"
  error="Confirm you have read the privacy note." />
<RadioGroup legend="How should we reply?" name="reply" value="email"
  help="Choose one."
  options={[
    { value: 'email', label: 'Email', description: 'Replies within two working days.' },
    { value: 'phone', label: 'Phone' },
    { value: 'post', label: 'Post' },
  ]} />
<RadioGroup legend="Billing period" name="billing"
  error="Choose a billing period."
  options={[
    { value: 'monthly', label: 'Monthly' },
    { value: 'yearly', label: 'Yearly' },
  ]} />
<Switch id="reply-fast" name="reply-fast" label="Reply within two working days"
  checked help="Takes effect as soon as you toggle it." />
```

Switch takes effect immediately, like an auto-saved preference; it is
not for submit-dependent forms. Native `required`, `disabled` and the
aria linking above are built into every control. Checkbox exposes the
native indeterminate state through a small initializer script that
sets the `input.indeterminate` property when the `indeterminate` prop
is passed.

## Combobox

Use `Combobox` for exactly one choice from a long known list
(12 or more options) where typing to filter beats scrolling:
service catalogues, product or place pickers, and other fixed sets
too long for a plain `Select`. It is an editable type-to-filter
combobox restricted to listed values — the only interaction model
shipped. Typed text is a filter, never a value: only a committed
pick (Enter, pointer, or leaving the field with a highlighted or
exactly matched option) sets the value, and unmatched text reverts
to the last committed label (or empties). Options may be `disabled`;
they stay visible, are skipped during keyboard navigation, and
cannot be committed.

```astro
---
import Combobox from '../components/ui/Combobox.astro';
---
<Combobox label="Service" name="service" required
  placeholder="Type to filter services"
  help="Start typing to filter. Arrow keys move, Enter picks."
  options={[
    { value: 'case-binding', label: 'Case binding' },
    { value: 'saddle-stitch', label: 'Saddle stitch' },
    { value: 'coil-binding', label: 'Coil binding — unavailable', disabled: true },
  ]} />
```

| Prop | Type | Notes |
| --- | --- | --- |
| `label` | `string` (required) | Persistent visible label, tied to the control by `for`/`id` |
| `name` | `string` (required) | Form field name; the native select carries it as the submission store |
| `options` | `ComboboxOption[]` (required) | `value`/`label` per option, optional `disabled` |
| `id` | `string` | Field id base; defaults to `field-<name>`, deriving the select, listbox, option, help, and error ids |
| `placeholder` | `string` | Input placeholder text; in the native fallback it also renders one leading empty-value option |
| `value` | `string` | Preset committed value; the matching option label shows in the field |
| `required` | `boolean` | Visible required asterisk; with a `placeholder` (or when no option is preselected) invalid until a real option is committed — without a placeholder and without a preset `value` the first option is the native value |
| `disabled` | `boolean` | Disables the text input, chevron, and native select |
| `help` | `string` | Help text linked with `aria-describedby` |
| `error` | `string` | Error text; replaces help in `aria-describedby` and sets `aria-invalid` |
| `emptyMessage` | `string` | Visible no-results row text; defaults to `No matches` |
| `class` | `string` | Merges onto the root element |

Remaining props (`...rest`) forward to the native `<select>`
fallback. Filtering is case-insensitive substring matching on the
trimmed option label; an empty filter shows every option. DOM
focus stays in the text input and the active option is virtual
focus via `aria-activedescendant`: ArrowDown/ArrowUp move (wrap,
skip disabled), Alt+ArrowDown opens, Alt+ArrowUp closes, Enter
commits the active option without submitting (with no active option
it settles as leaving — committing an exact match, reverting
unmatched text, or clearing whitespace — then allows native
submission/validation), Escape closes first (restoring the
committed label) and clears on a second press, Home/End/Left/Right
keep native cursor editing, and Tab/blur — or clicking or pressing
away onto another control, including a form Submit button — commits
a highlighted or exactly matched option (synced to the select before
the outside control acts), clears on empty text, or reverts unmatched
text. A native form reset restores the select default and the field
resyncs to it. A polite status region (never in `aria-describedby`)
announces the result count (`N results available` / `No results`).
The popup is a quiet hairline panel matching Menu, absolutely
positioned so opening causes no layout shift, with 44px option
targets; the popup and options have no transitions — the field
border uses the fast motion token and collapses to `none` under
`prefers-reduced-motion: reduce`.
IME composition is guarded: nothing commits mid-composition.

With JavaScript off (or before upgrade), the field is a real native
`<select>` with the same label, options, help/error, and required
rule. On upgrade, the select becomes visually hidden (never
`display:none`, so form state survives) and stays the submission
store: commits sync `select.value` and dispatch bubbling native
`input` and `change` events on the select, the text input (which
has no `name`) takes `required` so native validation focuses the
visible field, and the label's `for` moves to the text input.

Do use Combobox for one choice from a long known list where
filtering helps people find the option faster. Do not use it for
free text (use Input), for fewer than 12 options (use Select), or
as a multi-select (use Checkbox).

## Layout and grouping

Use a single column capped at the narrow container (`44rem`,
`.ds-container--narrow`). Group related fields with a `fieldset` and
`legend`, or with the template groups where a template already
provides them.

- Keep labels persistent; never use a placeholder as the only label.
- Mark requirements one way per form: "Fields marked * are required."
  at the top, or label optional fields "(optional)". Do not mix both.
- Give a Select a `placeholder` ("Choose…") so a required select can
  be left unanswered and validated. The `placeholder` prop renders one
  leading empty-value option; never add a second empty option by hand.
  A required Select is invalid until a real choice is made; an optional
  Select stays clearable back to its placeholder. A Combobox
  `placeholder` plays the same role in its native fallback, and a
  required Combobox is invalid until an option is committed — with a
  `placeholder` (or when no option is preselected); without a
  placeholder and preset value the first option is selected natively.

```astro
<Select label="Topic" name="topic" placeholder="Choose a topic" required
  options={[{ value: 'repairs', label: 'Repairs' }]} />
```
- Offer one primary submit and a secondary action beside it. Never
  disable the submit button as the only feedback for invalid input.
- Set `autocomplete` values (`email`, `name`, …) on fields that ask
  for well-known data.
- Keep targets at 44px (`2.75rem`) and let the layout wrap cleanly at
  360px. Wrap calm groups in the quiet voice (`data-voice="quiet"`).

## Native date, time, and file inputs

Use `Input` with the native picker types; there is no custom date or
upload widget and no new token.

- `type="date"`, `type="time"`, or `type="datetime-local"` with a visible
  label and help text; set `autocomplete` where it fits (for example
  `autocomplete="bday"` for a birth date) and `required` when the value
  must be given. The browser's native picker controls keyboard and
  assistive-technology behaviour, so keep them.
- `type="file"` with a visible label and help text, an `accept`
  attribute naming the allowed types, and `required` when a file must
  be supplied. The form needs `enctype="multipart/form-data"`; validate
  type and size again on the server — the client hint is not proof.
- No custom upload widget or dropzone, no hidden labels, and no
  placeholder-as-label. Native date, time, and file controls are
  intentionally quiet and standard, like every other field here.

## Validation and error summary

Validate on submit only: run the form with `novalidate` and check
native validity yourself (`checkValidity`, including `typeMismatch`
for email and number fields) so the custom summary and messages stay
consistent. This is the contract already shipped in
`docs/templates/form-guide.md` and the AuthForm pattern; there is no
separate ErrorSummary component.

On an invalid submit, show an error summary and move focus to it once:

```html
<div role="group" aria-labelledby="form-error-heading" tabindex="-1" hidden>
  <h2 id="form-error-heading">There is a problem</h2>
  <ul>
    <li><a href="#email">Enter an email address.</a></li>
    <li><a href="#reply-email">Choose how we should reply.</a></li>
  </ul>
</div>
```

1. The summary is a `role="group"` region labelled by its heading,
   focusable with `tabindex="-1"`, headed "There is a problem", and
   hidden until the first invalid submit.
2. Each summary entry links to its field; activating the link moves
   focus to the field.
3. Focus the summary once on invalid submit. Never put `role="alert"`
   on the already-focused summary — screen readers would announce it
   twice.
4. Show the same wording inline at the field, linked with
   `aria-invalid="true"` and `aria-describedby` (merged with the help
   ids where help remains). The summary text and the inline text are
   identical for each field.
5. Clear a field's error on edit after the first invalid submit, and
   remove or hide its summary entry when it is fixed.
6. Confirm success with a persistent status region
   (`role="status"`); do not auto-dismiss it.

## Accessibility and states

- Checkbox, RadioGroup and Switch all render a native `<input>`:
  Checkbox is a plain native checkbox (no role override); RadioGroup
  uses native radios grouped by `fieldset`/`legend`, so arrow keys
  move between options natively; Switch is a native checkbox carrying
  `role="switch"`, so its checked state maps to the switch state and
  Space toggles it.
- The native indeterminate state reads as "mixed" to assistive
  technology when the `indeterminate` prop is set.
- Labels are visible and tied to their input; the `legend` names each
  radio group. Help and per-option descriptions link through
  `aria-describedby`; an error replaces help there.
- Errors are never colour-only: the message text plus
  `aria-invalid` carry the state, and the shape (check mark, dash,
  centre dot, knob position) states the control's value.
- Focus draws a 2px `accent-strong` ring on the visual box, circle or
  track. Disabled controls dim and are not focusable.
- The controls have no transitions or animations, so they are safe
  under `prefers-reduced-motion` by construction. Light and dark
  modes come from the same semantic tokens.
- Every row is at least 44px (`2.75rem`) tall.
- Combobox keeps DOM focus in its text input and moves a virtual
  highlight with `aria-activedescendant` (wrapping, skipping
  disabled options); a hidden polite status announces result
  counts and `No results`, and a visible `No matches` row shows
  when the filter matches nothing. Escape is two-stage (close,
  then clear), Tab/blur commits a highlighted or exactly matched
  option or reverts unmatched text, opening the absolute popup
  shifts no layout, options are 44px targets, and the popup and
  options have no transitions (the field border uses the fast motion
  token and collapses to `none` under `prefers-reduced-motion: reduce`).

## Verification

Run the project gates after changing form controls: `npm run audit`
on root and starter (54 / 55 files), the contrast check
(`node scripts/contrast.mjs`, 80/80), catalog build/check (`45
components, 46 files`), starter sync check (142 files: 52 single,
28 UI, 7 patterns, 10 sections, 45 cards), smoke (190 checks),
browser tests (24/24: 16 interactions + 8 visual baselines), and
both Astro builds (8 pages each). The lab demos live at
`data-lab="form-controls"` and `data-lab="combobox"` on the design
page; Checkbox, RadioGroup, Switch and Combobox are catalogued with
their `indeterminate`, `fieldset` and `legend` contracts (Combobox:
`options`, `emptyMessage`), and the shapes above reference
`docs/templates/form-guide.md`, AuthForm, `aria-describedby`,
`aria-invalid` and `role="status"`.
