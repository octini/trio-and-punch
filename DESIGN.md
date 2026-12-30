---
name: portable-design-system
version: 1.4.0
wave: 5
status: v1.4.0-minor-release
source_of_truth: tokens/tokens.json
generator: style-dictionary@4.4.0
entry: src/styles/theme.css
fonts: [Bricolage Grotesque, Inter]
license_notes: Bricolage Grotesque + Inter via Fontsource variable packages (OFL). No third-party design-system code or brand assets.
---

# Design System v1.4 — Trio + Punch

Docs and sources (this file is the current contract; guides hold depth):

- `README.md` · `starter/` (synced kit, 142 files) · `AGENT_PLAYBOOK.md` ·
  `AGENTS.md` · `VERSION`
- Why/access: `docs/principles.md` · `docs/accessibility.md` (contrast, focus,
  motion, per-component notes) · `docs/content-voice.md` ·
  `docs/governance.md` · `docs/definition-of-done.md` · `docs/site-quality.md` ·
  `docs/browser-tests.md`
- Guides: `docs/forms.md` · `docs/loading.md` · `docs/alerts.md` ·
  `docs/theming.md` · `docs/icons.md` · `docs/navigation.md` · `docs/table.md` ·
  `docs/brand.md` · `docs/imagery.md` · `docs/data-viz.md` ·
  `docs/content-primitives.md`
- Catalog: `components.json` + `docs/components/` cards (45 entries; source
  `catalog/components.meta.json` + Astro Props via
  `scripts/build-catalog.mjs`) · template cards `docs/templates/*-guide.md`
- Tooling: `scripts/audit.mjs` · `scripts/check-site.mjs` ·
  `scripts/benchmark.mjs` + `benchmarks/` (protocol, rubric, 4 briefs, results
  incl. `benchmarks/results/2026-12-18-baseline.md` and
  `benchmarks/results/2026-12-19-v1.4.md`)
- Routes: `/` (`src/pages/index.astro`) · `/design` lab · `/sections` showcase
  · templates `src/pages/templates/{marketing,content,form,data-list,404}.astro`
- History (repo root only, never synced): `docs/history/verification-log.md` ·
  `docs/history/changelog-archive.md`. Current notes: `docs/changelog.md`.

## Overview

Original portable system: warm cream paper, plum ink, coral action,
periwinkle/mint supports. Punch is the in-page default (Button, Card, Badge,
Tabs, Accordion, Menu trigger, Pagination current, Alert): 2px ink borders,
small hard offset shadow. Calm regions opt into quiet via one
`data-voice="quiet"` wrapper (hairlines, soft/no shadow). v1.4.0 is current
(see `docs/changelog.md`); `AGENT_PLAYBOOK.md` is the agent operating guide.

Starter: `starter/` is a self-contained v1.4.0 kit (own `package.json`, tokens,
theme, components, patterns, sections, docs, playbook; starter-unique `/`,
`/guide`, `/contact` plus synced template routes — 8 pages built). Sync is
byte-for-byte from canonical root files via `npm run starter:sync`; never
hand-edit synced copies. `npm run starter:check` verifies parity.

Current counts (v1.4.0): 28 UI primitives · 7 patterns · 10 section recipes ·
5 page templates · 45 catalog entries total: 28 UI + 7 patterns + 10 sections
(45 components / 46 files) · 142 synced files (52 single) · smoke 190/190 ·
contrast 80/80 AA · browser 24/24 (16 interactions + 8 visual baselines) ·
audit root 54, starter 55, both 0/0 · root/starter builds 8 pages each.

Invariants:

1. `tokens/tokens.json` (DTCG) is the only source of truth. Never hand-edit
   `dist/tokens.css`; rebuild with `npm run tokens:build`.
2. Semantic tokens only (`paper`, `ink`, `accent`, `support-1`…), never
   primitives (`paper-50`, `accent-300`) in components.
3. Every colour ships light+dark pairs (status included); dark is class-based
   (`.dark` on `<html>`). Every fill passes AA both modes, resting+hover.
4. Max two fonts. Brand trio closed except semantic status roles; supports
   fixed. Two border widths, one soft shadow, one bounded motion scale.

## Colors

Base scale (cream paper, plum ink):

| Role | Light | Dark |
|---|---|---|
| `paper` (page) | `#fbf8f5` | `#241a2e` |
| `paper-raised` (cards) | `#ffffff` | `#332539` |
| `ink` (text) | `#30203a` | `#fbf8f5` |
| `muted` (secondary text) | `#6b5a78` | `#c4b3cc` |
| `border` (quiet lines) | `#e3d2cc` | `#4a3a56` |

Accent ramp (coral, the amp knob): `100 #ffdbe4` → `200 #ffb3c6` →
`300 #ff708f` (core) → `400 #f06085` → `500 #b81f4d` → `600 #9c1743` →
`700 #7a0e35` → `800 #57233a` (dark soft background). Light `accent` = 300,
dark `accent` = 300, plum text on top both modes. `accent-strong` is hover
fill + accent text (700 light / 200 dark); primary hover pairs strong fill
with `paper` text. `accent-soft` = tint (100/800); `accent-ink` = text on
solid accent (plum `#30203a` / deep plum `#241a2e`). Brand text, borders,
focus rings, links use `accent-strong`, never the coral fill.

Supports (fixed; knob never moves them):

| Token | Value | Pairs with |
|---|---|---|
| `support-1` (periwinkle) | `#7894ed` | `accent-ink` |
| `support-1-soft` | `#dde5fd` | `accent-ink` |
| `support-2` (mint) | `#66dfbf` | `accent-ink` |
| `support-2-soft` | `#d3f5e8` | `accent-ink` |

### Status colors

Seven semantic tokens, light+dark pairs (success/info reuse support softs,
identical both modes). Meaning-only: never decorative/brand, never moved by
the amp knob, never colour alone — always icon + visible status word/title.

| Token | Light | Dark | Use |
|---|---|---|---|
| `status-error-soft` | `#fbe4e0` | `#4b2524` | Error tint bg; pair `status-error-strong` |
| `status-error-strong` | `#9f2a24` | `#ffb4a8` | Error text/borders, `danger` outline |
| `status-error` | `#c0392b` | `#ff8a7a` | `danger-solid` final confirmation only |
| `status-warning-soft` | `#fbf0d2` | `#46351a` | Warning tint bg |
| `status-warning-strong` | `#7a5200` | `#f2c96d` | Warning text/borders (never for errors) |
| `status-success-soft` | `#d3f5e8` | `#d3f5e8` | Success chip; `accent-ink` + icon + word |
| `status-info-soft` | `#dde5fd` | `#dde5fd` | Info chip; `accent-ink` + icon + word |

Rules: warning ≠ error; `danger` outline is the destructive default,
`danger-solid` (solid `status-error`) only at final confirmation; body text
stays neutral (`ink`/`muted`); alert/banner recipe is paper card + tinted
chip with status word. All pairs checked ≥4.5:1 both modes (80/80: 48 text
at 4.5:1 + 32 chart at 3:1) by `scripts/contrast.mjs`; live ratios in
`docs/accessibility.md`.

### Amp / tone the accent (single-knob path)

In `tokens/tokens.json` move `semantic.light.accent` + `semantic.dark.accent`
one step together along the ramp: amp up light 300→400, dark 300→200; tone
down light 300→200, dark 300→400. Then `npm run tokens:build` +
`npm run contrast`; step back if below 4.5:1. Never add a brand hue outside
the trio; never move supports or status ramps.

Tailwind: `ds:bg-accent`, `ds:text-accent-strong`, `ds:bg-accent-soft`,
`ds:text-accent-ink`, `ds:bg-support-1/-soft`, `ds:bg-support-2/-soft`,
`ds:border-border`, `ds:bg-paper(-raised)`, `ds:text-muted`; status handles
`ds:bg/text-status-*` mirror the tokens above.

## Colour balance

Original palette unchanged: no token hue or value changes. Option D is a
distribution rule, not a palette change. Periwinkle and mint supports
carry ambient/secondary colour fields; coral stays scarce for signals —
primary actions, links, focus, active/selected states, validation, and
emphasis (roughly 10% of a view).

- `QuoteSection surface="support-1|support-2"`: light mode is a full-bleed
  support-soft band with `accent-ink` label, quote, caption and name. Dark
  mode returns the section to `paper` and renders the figure as an inset
  `paper-raised` hairline panel (`accent-strong` label, ink text, muted
  caption).
- `StatsStrip surface="support-1|support-2"`: tinted stat panels with
  `accent-ink` text in both modes; the section ground stays paper.
- `Badge variant="support-1|support-2"`: ambient cool tags (soft tint,
  `accent-ink` text/border/shadow; quiet hairline under
  `[data-voice="quiet"]`).
- Templates and showcase use it: marketing and the sections showcase take
  a support-2 quote band (the showcase also takes support-1 stats) and
  support hero badges; the content template diagram steps use support
  tints; the form template sits on a support-1 mat in light and a raised
  panel with a support-1 hairline frame in dark. Categorical charts lead
  cool-first: `data-2` → `data-3` → `data-1`.

**Soft first, solid as accents.** Support-soft tints are the default for
every support surface and secondary field — bands, panels, tags, pips,
markers, table headers, diagram steps, and form mats. Solid
support-1/support-2 fills are reserved for small accent marks (a seal, a
dot, a compact icon chip) and never large fills, bands, panels, pips,
markers, or table headers. Both pair with accent-ink text; the lighter
soft tints are preferred at scale because solid mint/periwinkle become
distracting beyond small accents.

Rules: text on support tints is always `accent-ink` (never `ink`/`muted` —
support softs stay light in both modes); never add coral to break warmth;
supports stay fixed (the accent knob never moves them) and are not status
meaning (success/info aliases stay semantic-only); the 80/80 contrast
pairs are unchanged; dark-mode full-width support bands become inset
panels, not bright edge-to-edge bands.

## Typography

Two variable OFL families via Fontsource in `theme.css`
(`@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/inter`),
registered as `Bricolage Grotesque Variable` / `Inter Variable` — token
`--font-display`/`--font-body` use those exact names or text falls back to
system fonts. Display (Bricolage) for headings/display only; body (Inter) for
everything else (`html` default). Role-based: eight roles bundle family,
weight, size (`--type-<role>-size`), leading, tracking in `dist/tokens.css`
(source: `type` group). Components use role vars/classes — never raw
`font-size`/`line-height`/`letter-spacing` (smoke-enforced).

| Role | Fam | Wt | Size | Lead | Track | Use |
|---|---|---|---|---|---|---|
| `display` | Bricolage | 700 | `clamp(2.5rem,1.95rem+2.7vw,4rem)` | 1.05 | -0.02em | Hero (`.ds-display`) |
| `h1` | Bricolage | 700 | `clamp(1.75rem,1.55rem+0.95vw,2.25rem)` | 1.15 | -0.015em | Page h1 |
| `h2` | Bricolage | 700 | `clamp(1.375rem,1.25rem+0.6vw,1.75rem)` | 1.2 | -0.01em | Section h2 |
| `h3` | Bricolage | 700 | `1.125rem` | 1.3 | -0.005em | Card/Modal/Empty titles |
| `body` | Inter | 400 | `1rem` | 1.6 | 0 | Prose, ledes |
| `body-sm` | Inter | 400 | `0.875rem` | 1.55 | 0 | Controls, labels, tables |
| `caption` | Inter | 400 | `0.75rem` | 1.4 | 0 | Badges, tooltips, meta |
| `eyebrow` | Inter | 600 | `0.75rem` | 1.4 | 0.06em | Uppercase labels |

Measures: `--measure-prose: 65ch`, `--measure-lede: 55ch`. Access:
`.ds-type-{display,h1,h2,h3,body,body-sm,caption,eyebrow}` +
`.ds-measure-{prose,lede}` in `@layer components`; bare `h1/h2/h3` carry
roles (balance wrap); Tailwind `ds:font-display`, `ds:font-sans`,
`ds:text-<role>`, `ds:max-w-{prose,lede}`.

Rules: rem only; fluid `clamp()` for display/h1/h2; body never below 16px.
One h1 per page, no skipped levels, never pick a tag for visual size — apply
a role class. Important text never truncated. Component weights may stay
explicit (e.g. Button 600, Toast title 700); sizes/leading/tracking always
from role vars. Zoom/reflow-safe at 200%.

## Layout

Single entry `src/styles/theme.css` (imported once per Layout); `@layer base`
sets `paper`/`ink` so unstyled markup reads correctly both modes. Spacing is
Tailwind's 4px scale (not duplicated as tokens; see Density). Layout tokens
(`layout` group → `--layout-*` in `dist/tokens.css`); text measure stays a
typography token, layout never overrides it.

Breakpoints (content-driven, never device-named):

| Token | Value | Use |
|---|---|---|
| `--layout-breakpoint-sm` | 40rem | First shift (stack/wrap) |
| `--layout-breakpoint-md` | 56rem | 2-col collapse; homepage split stacks |
| `--layout-breakpoint-lg` | 72rem | Full page width |

`theme.css` mirrors these as literal rem Tailwind `--breakpoint-*` keys
(vars unusable in media queries; keep in step). Prefixed responsive syntax
is `ds:md:col-span-8` (smoke-verified; `md:ds:` does not compile).
Hand-written queries use resolved rem + token comment. Prefer container
queries inside reusable components; viewport breakpoints for page layout.

Containers/gutters: `--layout-container-page` 72rem (page frame),
`--layout-container-narrow` 44rem (PageHeader/readers),
`--layout-container-form` 28rem (forms/modals), `--layout-gutter`
`clamp(1rem,3vw,2rem)`. Section rhythm: `--layout-section`
`clamp(2.5rem,6vw,4rem)`, `--layout-section-compact` `clamp(1.5rem,3vw,2.5rem)`.

Primitives (`@layer components`, mobile-first): `.ds-container` (page+gutter),
`.ds-container--{narrow,form,full}`, `.ds-section(/--compact)`, `.ds-grid`
(12 fluid cols), `.ds-grid--auto` (auto-fit `minmax(16rem,1fr)`), `.ds-stack`
(`--sm`/default/`--lg`/`--xl` = 0.5/1/1.5/2rem). One container per section,
never nested; full-bleed bg on outer section, container inside; no invented
max-widths or negative-margin breakouts.

Skip link/focus: `Base.astro` renders `.ds-skip-link` first in `<body>`
(hidden by transform, never `display:none`) as a punch pill on focus. Every
page provides `<main id="main-content" tabindex="-1">`;
`scroll-padding-top: 5rem` clears the sticky header (WCAG 2.4.11);
`#main-content:focus { outline: none }` suppresses the programmatic ring.

## Section recipes

10 static recipes in `src/sections/` from existing primitives only (no new
tokens/fonts/motion; no own JS; `data-recipe` markers). Showcase `/sections`
composes all 10 with labelled fictional Tidewater Books copy — replace facts,
quotes, numbers, prices before publishing; real pages pick only sections
that earn their place.

| Recipe | File | Job / contract |
|---|---|---|
| HeroSplit | `src/sections/HeroSplit.astro` | 7/5 split at `md`; `visual` slot only if supplied (no placeholder); `headingLevel` 1/2 default 1; eyebrow/title/lede, primary+optional secondary, `facts` |
| HeroStatement | `src/sections/HeroStatement.astro` | Typographic hero, no visual; same actions/`facts`, `headingLevel` default 1 |
| FeatureRows | `src/sections/FeatureRows.astro` | `items` (label/title/body/detail) hairline rows, h3 headings; max 5 recommended; never 3 identical cards |
| QuoteSection | `src/sections/QuoteSection.astro` | `figure`+`blockquote`+`figcaption`; quote + name/role; one per page, no carousel; optional `surface` (`paper` default / `support-1` / `support-2` cool band, dark inset panel) |
| StatsStrip | `src/sections/StatsStrip.astro` | `items` (value/label/note), max 4, real numbers, tabular-nums; optional `surface` (`paper` default / `support-1` / `support-2` tinted panels) |
| PricingPlans | `src/sections/PricingPlans.astro` | `plans` 2–3, max 1 `recommended` (punch card, accent Badge, only primary Button); tabular prices |
| FaqSection | `src/sections/FaqSection.astro` | Quiet heading above consumer `Accordion` slot; `voice` defaults quiet; 5–8 items |
| FormCta | `src/sections/FormCta.astro` | Name/Email/Message in quiet Card; labels, `required`, autocomplete, unique ids, `action` POST; submit never disabled |
| CtaBand | `src/sections/CtaBand.astro` | Ink band (`--ink`/`--paper`, AA both modes); one primary + optional paper link; paper focus ring; once per page |
| FooterColumns | `src/sections/FooterColumns.astro` | `brandLabel`/`blurb`/`columns` as labelled navs, optional `note`/`bottomLinks`; quiet |

Composition: one job/section; default hero → features/proof →
quote/stats (real only) → pricing → FAQ → form CTA or CTA band → footer.
One primary action/section (same label hero + closing CTA); supports carry
ambient colour; coral stays scarce for signal (quiet default, punch only
recommended card or ink band); one ink band/page;
mobile-first 360px-safe; heading semantics kept (one h1). Catalog category
`section` (45 entries); synced in starter.

## Page templates

Five copyable templates (not components; catalog stays 45/46, starter 142
files/52 single, builds 8 pages, smoke 190), synced byte-for-byte with cards
in `docs/templates/`:

| Template | Route | File | Card | Sample |
|---|---|---|---|---|
| Marketing landing | `/templates/marketing` | `src/pages/templates/marketing.astro` | `docs/templates/marketing-landing.md` | Harborline Bicycle Works |
| Content/docs | `/templates/content` | `src/pages/templates/content.astro` | `docs/templates/content-guide.md` | Fieldnote |
| Form | `/templates/form` | `src/pages/templates/form.astro` | `docs/templates/form-guide.md` | Alder & Ash Woodworking |
| Data-list | `/templates/data-list` | `src/pages/templates/data-list.astro` | `docs/templates/data-list-guide.md` | Alder & Ash Woodworking |
| 404/error | `/templates/404` | `src/pages/templates/404.astro` | `docs/templates/404-guide.md` | Alder & Ash Woodworking |

Marketing sample: fictional "Harborline Bicycle Works" repair shop, labelled
(`data-template-note`, footer note, "Sample testimonial" attribution). No
fake proof as real. Approved 7-band composition: Header → HeroSplit (single
h1; quiet "Service menu" Card with support-1/2 hero badges) → FeatureRows (3) → QuoteSection (`surface="support-2"` mint band) →
PricingPlans (3; Season care recommended, only punch/primary) → FaqSection +
Accordion (5, `headingLevel` 3) → FormCta → FooterColumns. One conversion
point; StatsStrip/CtaBand/HeroStatement stay library variants. Adaptation:
copy file, replace brand/copy/plans/FAQ/links, point FormCta `action` (sample
`#`) at a real endpoint, update Base title, keep labels/`required`/
autocomplete/ids/heading order, remove sample notice when real. Links are
self `#` anchors; no custom JS; scoped CSS token/type-role only. Follow
`docs/templates/marketing-landing.md`; run `npm run build`.

## Prose + content template

`.ds-prose` (`theme.css`, `@layer components`) is the fixed quiet read mode:
no new tokens/fonts/motion/smooth-scroll. Text children cap at
`--measure-prose` (65ch); wide blocks (`pre`, `figure`, `.ds-tablewrap`, raw
`table`) may use 100%. h2/h3 take their roles, h4 display face at body vars;
`id` headings get `scroll-margin-top: 5rem`. Both voices quiet (hairlines,
no punch/shadow). Links `accent-strong` underlined (thicken on hover), 2px
focus ring. Inline code: system mono at 0.9em on `paper-raised`, hairline,
`radius-sm`. `pre`: `paper-raised`, `radius-card`, `overflow-x:auto`,
focusable labelled region (`tabindex=0`, `role=region`) with focus ring.
Blockquote: neutral hairline inline-start rule. `figcaption` muted; raw
`table` hairline rows; `hr` hairline. Mono stack
(`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`) is code-only,
not a brand font. Note: Tailwind preflight strips list markers — content
lists use `.ds-prose` or restore `list-style` explicitly.

Content template (`src/pages/templates/content.astro`, `/templates/content`,
card `docs/templates/content-guide.md`): fictional Fieldnote guide
"Publishing your first guide", visibly labelled. Header → notice →
Breadcrumbs → PageHeader+meta (single h1) → reading grid → FooterColumns.
At ≥56rem article is 44rem with sticky 14rem `aria-label="On this page"`
rail (6rem offset); narrow stacks rail above. `article.ds-prose` carries
ids `before-you-start`, `write-in-plain-structure`,
`add-code-media-and-tables`, `check-and-publish` (+ h3s), lists, inline code,
focusable `pre`, blockquote, CSS figure (`role=img`+`figcaption`; steps in
support tints), `Table`
(caption "Publishing steps"), `hr`, descriptive links. Copy file, replace
copy/links/metadata, keep toc↔heading ids in sync, remove notice when real.

## Form page template

Copyable settings/contact page (`src/pages/templates/form.astro`,
`/templates/form`, card `docs/templates/form-guide.md`): fictional Alder &
Ash sample, visibly labelled. Base → Header (mailto `Email us`) → notice →
PageHeader (eyebrow Contact, single h1 "Request a quote", meta line) → quiet
Card on a support-1 mat in `.ds-container--narrow` (dark: raised panel with
support-1 hairline frame) holding error-summary/success slot + form
(`novalidate`, `id=form-template`, required note "Fields marked * are
required. Optional fields are labelled (optional)."); fieldset `About you`
(Name required `autocomplete=name`; Email required `type=email`
`autocomplete=email`; Phone (optional) `type=tel` `autocomplete=tel` help
"Only if you prefer a call."); hairline divider; fieldset `Your project`
(Topic required `Select` `placeholder="Choose a topic"` + help "Pick the
closest match."; Budget (optional) `Select` `placeholder="Select a range
(optional)"`; Message required `Textarea rows={6}` with help); actions
primary `Send request` + secondary mailto `Email us instead` → compact
Footer. No breadcrumbs/sidebar/two-column fields; self anchors only. Script
is progressive enhancement (sample `action="#"` intercepted to show success).

Validation/feedback: submit-only via native constraints (incl. email
`typeMismatch`); nothing errors untouched while typing. Summary above fields:
`role=group` (`aria-labelledby`, `tabindex=-1`, hidden initially, never
`role=alert`), focused once on invalid submit, one `<a href="#field-id">` per
field (focuses its field); fixed entries removed on edit. Inline errors under
fields, wording identical to summary, `aria-invalid` +
`aria-describedby` merged with help id, cleared on edit. Messages:
"Enter your name." / "Enter an email address." / "Enter an email address in
the format name@example.com." / "Choose a topic." / "Enter a message about
your project." Success occupies same slot as persistent `role=status`
(`aria-live=polite`) headed "Request received": no auto-dismiss, never
toast-only, no required focus move. Conventions: asterisk + visible required
note; `(optional)` labels; every Select uses `placeholder` prop (one leading
empty option, never a second manual one); date/time/file via `Input` types
with visible label/help, no custom picker; submit never disabled. Status is
icon (WarningCircle/Check) + visible word, never colour alone.

A11y: one h1; `fieldset`/`legend`; visible labels/autocomplete/`required`/
help; 2px `accent-strong` rings (incl. focused summary); 360px-safe single
column; no transitions declared (reduced-motion inherited); skip link/
landmarks from shell; semantic tokens only. Field ids `${formId}-*` (unique
`formId` per copy). See `docs/accessibility.md` (Form page template).

## Data-list page template

Copyable admin page (`src/pages/templates/data-list.astro`,
`/templates/data-list`, card `docs/templates/data-list-guide.md`): fictional
Alder & Ash "Project requests", visibly labelled. Base → Header (no action
slot, primary never duplicated) → notice → PageHeader (eyebrow `Shop admin`,
primary `New request` → `/templates/form` + icon-only Menu `More request
actions`: Export CSV / Print summary / separator Archive selected
(`danger: true`, wire from `ds:table-select`)) → `#request-list` inside one
`[data-voice="quiet"]` `.dl-layout` (toolbar + state-preview Tabs) → Footer.

Toolbar: quiet `.dl-toolbar`, `<form role="search" aria-label="Filter
requests" method="get">` grid 1→2 cols at 40rem →3 at 56rem: `Input` Search
requests (`name=q`, placeholder "Reference or client") + `Select` Status
(`name=status`, All/New/Quoted/Won/Closed); primary `Apply filters` +
secondary `Clear filters`. GET leaves `q`/`status` in query for the server.

`Tabs` (`ariaLabel="Sample result states"`: all/loading/empty/error) are a
sample-only preview — real apps render exactly one state and drop the Tabs
wrapper/panels; never toast-only feedback:

- All: "Showing 6 of 42 requests · Page 2 of 7" + `Table` (caption "Project
  requests"; Reference sortable, Client, Service, Estimate (CAD) sortable
  right-aligned tabular, Status, Due sortable tabular) + `Pagination`
  (2/7, `hrefForPage` `/templates/data-list?page=N`).
- Loading: `role=status` polite, `aria-busy=true`, "Loading requests…",
  static skeleton bars `aria-hidden` — no animation/shimmer, height kept.
- Empty: `EmptyState headingLevel={2}` "No requests match these filters" +
  `Clear filters`.
- Error: `ErrorState headingLevel={2}` "We couldn't load requests" +
  `Try again`; `live` off by default (no `role=alert`, no toast).

No custom page JS (Table/Tabs/Menu keep built-ins). Table rows are plain
`Record<string,string>` — no per-row slots/menus; page actions live in the
PageHeader Menu (per-row actions: Table enhancements). A11y: one h1, visible
labels, caption/scope/`aria-sort`, visible status words, quiet wrapper,
polite busy loading, 360px stack + horizontal table scroll. See
`docs/accessibility.md` (Data-list) and the guide card.

## 404 / error page template

Standalone error page (`src/pages/templates/404.astro`, `/templates/404`,
card `docs/templates/404-guide.md`): fictional Alder & Ash, visibly labelled.
For a site 404 copy to `src/pages/404.astro` (fix import depth `../../`→`../`).
Base → Header (no actions slot) → `<main id="main-content" tabindex="-1">` →
notice → section (`aria-label="Requested page not found"`) narrow container,
quiet `.error-shell` → `ErrorState headingLevel={1}` "Page not found" (single
h1; cause + next steps; primary `Go to the homepage` `/`, secondary
`Request a quote` `/templates/form`) → recovery nav (`aria-label="Recovery
links"`, "Or try one of these pages": Project requests, Email Alder & Ash
mailto) → caption "Error 404" → compact Footer.

Contract: `headingLevel` is 1|2|3|4 (default 2) — 1 standalone, 2–4 nested.
Static 404 leaves `live` off (no `role=alert`); `live` opt-in for async only,
adds role to inner message, never the section. Warning chip pairs icon with
title words (never colour-only). Use ErrorState for failures, EmptyState for
nothing-yet, Toast only transient. Copy plain/calm: cause + steps, no blame,
jokes, illustration, auto-redirect, or dead search. Recovery: one primary,
one secondary, quiet 44px links (`min-height:2.75rem`), 2px rings; error code
stays a caption. Narrow 44rem column, wraps at 360px; no motion/JS declared.
Audit `page-h1` recognises `ErrorState headingLevel={1}`. See
`docs/accessibility.md` (404) and the guide card.

## Homepage

`src/pages/index.astro` (`/`) via `Base`+Header/Footer, existing components
(`Button`, `Badge`, `Icon`) + semantic tokens only: no new JS/tokens/colours,
no decorative gradients/blobs/glow (hero hairline grid only gradient use),
no external images/emoji/autoplay. Structure: Header → split specimen hero
(`#top`, 7/5; single h1 "Warm paper, plum ink, and a little punch."; CTAs
`/design`, `#start`; facts "28 primitives · 7 patterns · 80 contrast checks
pass AA"; specimen = type card, five swatches, punch controls card) →
Identity strip (`#identity`) → ink Start band (`#start`, `--ink`/`--paper`
inverses in dark; "Start in 60 seconds." `pre`, paper focus ring) → Browse
index (`#index`, real links to lab anchors, `/sections`, `/templates/marketing`)
→ Why essay (`#why`) → Footer. Editorial split rows (10rem label); collapse
at 56rem; `pre` scrolls. Hover-only bounded motion, removed under reduced.

## Elevation

One soft shadow `--shadow-soft` (`0 8px 24px -8px rgb(28 20 12 / 0.8
alpha-hex cc)`; handle `ds:shadow-soft`) for quiet surfaces/modals (`.ds-lift`
hover keeps it; quiet wrapper does not change it). Punch default instead:
`3px 3px 0 var(--ink)` (Button/Card/Menu trigger), `2px 2px 0 var(--ink)`
(Badge/Pagination current), collapsing to `0 0 0` on press; quiet restores
hairlines no/soft shadow on covered components.

## Motion

Bounded scale; pick by job, never hardcode durations/curves.

| Token | Value | Use |
|---|---|---|
| `motion-duration-fast` | 100ms | Micro: colour/border/focus fades (Button fields, field borders, Nav, Modal close, Accordion trigger/caret, Toast close, Menu hover) |
| `motion-duration-base` | 150ms | Lift/press transform+shadow (`.ds-lift`, Button, Card) |
| `motion-duration-slow` | 250ms | Reveals: Tooltip, Accordion panel, Toast enter/exit, Menu open/close |
| `motion-ease-out` | `cubic-bezier(0.2,0,0,1)` | Entrances + interactive feedback |
| `motion-ease-in` | `cubic-bezier(0.3,0,1,1)` | Exits/dismissals only (Toast exit, Menu close) |

Legacy `--motion-duration`/`--motion-ease` aliases ship deprecated through
v1.x (removal ≥v2.0.0); new code uses explicit names. `theme.css` zeroes all
durations under `prefers-reduced-motion: reduce` as safety net; per-component
guards (`transition:none`, resets) still required everywhere. No auto-loop
except loading indicators; no scroll-triggered motion. Rationale follows
published guidance (Material 3, Carbon, NN/g, Atlassian); original synthesis.

## Density

No compact mode, density tokens, or size variants — Tailwind 4px spacing is
the only system; density comes from voice+typography, never shrinking
controls. Recipe: wrap dense punch clusters in `data-voice="quiet"`;
numeric columns `tabular-nums` (`ds:tabular-nums`), right-aligned, consistent
decimals (proportional numerals stay in body text); targets ≥24×24px
(WCAG 2.5.8 AA floor), aim 44×44 (2.5.5 AAA). Never shrink below 24px.

## Shapes

| Token | Value | Use |
|---|---|---|
| `radius-sm` | 4px | Chips, small controls |
| `radius-card` | 8px | Quiet cards, fields |
| `radius-punch` | 12px | Punch cards (default) |
| `radius-slab` | 16px | Large panels |
| `radius-pill` | 100px | Pills, badges, toggles |
| `border-hairline` | 1px | Quiet borders, fields, overlays |
| `border-punch` | 2px | Default on Button/Card/Badge/Tabs/Accordion/Menu trigger/Pagination current |

Handles `ds:rounded-sm/card/punch/slab/pill`. Punch = width + `ink` colour;
quiet = hairline + `border` token.

## Components

28 primitives in `src/components/ui/`, 7 patterns in
`src/components/patterns/`, `Base.astro` in `src/layouts/` (imports theme.css
once, renders slot). Semantic `var()` tokens only; shared motion `.ds-lift`
(base/ease-out + reduced fallback). Full API in `docs/components/*.md` cards
and guides; rows below are the contract summary.

| Component | File | Contract |
|---|---|---|
| Button | `ui/Button.astro` | primary/secondary/outline/danger/danger-solid × sm/md/lg; `<a>` if `href` else `<button>`; pill, 2px ink, hard shadow; hover strong fill + paper text; `danger` outline default, `danger-solid` final-only; `loading` keeps label/name, spinner, `aria-busy`, effective disabled (link coerces to disabled button) |
| Card | `ui/Card.astro` | Raised paper, 2px ink, 12px, hard shadow; eyebrow/title; `lift` opts `.ds-lift`; `as` default `article`, `headingLevel` default 3 |
| Badge / Tag | `ui/Badge.astro` | accent/neutral/outline; 2px ink + hard shadow; tag = Badge + leading icon |
| Icon | `ui/Icon.astro` | Phosphor, 60 names / six groups (Icons); static map; `name`, `size` default 20, `label`; `currentColor`, Regular; decorative `aria-hidden`, `label` → `role=img` |
| Input/Textarea/Select | `ui/Input.astro` etc. | Label+help+error, `aria-invalid`/`aria-describedby`, native keys; hairline, strong hover/focus; error in `status-error-strong` (asterisk stays `accent-strong`); body-sm text; `Select placeholder` = one leading empty option; date/time/file via `Input` types (see `docs/forms.md`) |
| Combobox | `ui/Combobox.astro` | One choice from 12+ list, type-to-filter; `label`/`name`/`options` required, `emptyMessage` default `No matches`; `role=combobox`, virtual focus `aria-activedescendant`, hairline popup 44px options, committed values only (Enter/pointer/Tab-blur commit, unmatched reverts, Escape two-stage); native select no-JS fallback stays form store (Form controls) |
| Checkbox | `ui/Checkbox.astro` | Native multi-select/consent, 44px full-row label, 20px box; `indeterminate` via initializer (only JS in controls); help/error via `aria-describedby`+`aria-invalid`; accent fill, `accent-ink` check/dash; no role override/transitions |
| RadioGroup | `ui/RadioGroup.astro` | Native radios `fieldset`/`legend`, one of 2–7; 44px rows, 20px circle; descriptions+help/error merged on every radio; native arrows, no JS |
| Switch | `ui/Switch.astro` | Native checkbox `role=switch`, immediate on/off only; 44×24 track, full-row target; never button switch, never submit-dependent forms (use Checkbox) |
| Spinner | `ui/Spinner.astro` | Quiet ring sm/md/lg (1/1.5/2rem); decorative or `role=status` with hidden label; spin slow×4, static reduced |
| Skeleton | `ui/Skeleton.astro` | Static hairline placeholders text/block/circle; decorative or `role=status`; no animation/shimmer ever |
| Progress | `ui/Progress.astro` | `label` required; determinate 0–100 clamped or indeterminate; `role=progressbar`, `aria-value*` deterministic only, no live region; scaleX slow/ease-out |
| Nav | `ui/Nav.astro` | Semantic list; `aria-current=page` strong underline |
| Table | `ui/Table.astro` | Labelled focusable scroll region (`role=region`, caption-named); sortable headers `aria-sort` active only + polite status; `align`/`tabular`; optional `selectable` (`ds:table-select`), `rowActions` quiet Menus (`ds:table-action`); guide `docs/table.md` |
| Modal | `ui/Modal.astro` | Native `<dialog>`; `[data-modal-open]` triggers, backdrop/Escape close; hairline panel (form container), soft shadow |
| Tooltip | `ui/Tooltip.astro` | Non-focusable wrapper on real trigger (own name) + ink bubble `role=tooltip` max 18rem, never focusable; script merges id into trigger `aria-describedby`; hover/focus reveal, hoverable bridge, persistent, Escape dismisses without focus move; rich content → dialog/disclosure/popover |
| Tabs | `ui/Tabs.astro` | APG tablist/tab/tabpanel, automatic activation, roving tabindex; arrows wrap, Home/End; panel `tabindex=0`; punch default, quiet overrides; no disabled tabs |
| Accordion | `ui/Accordion.astro` | APG button+`aria-expanded`/`controls`+region panel; independent, all closed initially; punch slabs, quiet hairlines; height slow/ease-out, caret fast/ease-out, instant reduced; `headingLevel` 2–4 default 3; no arrow keys |
| Breadcrumbs | `patterns/Breadcrumbs.astro` | `nav aria-label=Breadcrumb`, ordered ancestors + current `span aria-current` (not link); quiet chevrons, one line; overflow disclosure past `maxVisible` default 4/width; Tab/Enter only |
| Pagination | `ui/Pagination.astro` | Real links `hrefForPage`, `nav aria-label=Pagination`; current = non-link `span aria-current` punch pill (not colour-only); 7-slot truncation, decorative ellipsis; prev/next hidden at edges; quiet pills in wrapper; ≤1 page renders nothing; no arrow keys |
| Toast | `ui/Toast.astro` | Singleton once/page; punch paper + status chip (success mint, info periwinkle, error soft+strong+persist badge); success/info polite status, errors assertive alert, visual never live; success/info 5s pausable, errors persist; close always; focus never moved in (returns to trigger if close removed); `ds:toast` `{status,title,message,duration?}`; `<Toast client:load … />` |
| Menu | `ui/Menu.astro` | APG action menu (never sit nav lists); punch/icon triggers, quiet hairline panel both voices; roving DOM focus, APG keys, typeahead; `ds:menu-select` `{id,label}`, focus returns to trigger; flat only, no submenus/arrows; `<Menu client:load … />` |
| Alert | `ui/Alert.astro` | Persistent inline status; see Alerts |
| ThemeToggle | `ui/ThemeToggle.astro` | System/Light/Dark buttons `role=group` + `aria-pressed`; never switch; fixed quiet hairline; see Theming |
| PageHeader | `patterns/PageHeader.astro` | Eyebrow + h1-role title + lede (leade measure); narrow container |
| Header / Footer | `patterns/Header.astro`, `patterns/Footer.astro` | Sticky paper bar + Nav (`navLabel` default `Primary`); <56rem non-modal disclosure panel (Mobile navigation); hairline footer; page container+gutter |
| AuthForm | `patterns/AuthForm.astro` | Login Card (form container); unique generated id; visible labels+asterisk+note+autocomplete; `novalidate` submit-only; summary `role=group` (never alert) heading "There is a problem", focused on invalid, links focus fields; inline errors identical wording, clear on edit; messages "Enter an email address." / "Enter an email address in the format name@example.com." / "Enter your password."; generic `error` prop for server failure; email repopulated, password never |
| Empty / Error | `patterns/EmptyState.astro`, `patterns/ErrorState.astro` | Icon chip+headline+body+actions; Empty `headingLevel` default 2; Error 1\|2\|3\|4 default 2 (1 = standalone h1); Error `live` default false, inner message only; icon+word never colour alone |
| Avatar / Divider / Figure | `ui/Avatar.astro`, `ui/Divider.astro`, `ui/Figure.astro` | Content primitives; see Content primitives |

### Voice: punch by default, quiet on request

Punch default on in-page controls (Button, Card, Badge, Tabs, Accordion,
Menu trigger, Pagination current, Alert): 2px ink + hard shadow, press drives
shadow into frame. Fields, overlays, tables, nav, Breadcrumbs,
EmptyState/ErrorState, AuthForm stay hairline in **both** voices. Wrap calm
regions in `<div data-voice="quiet">`: covers Button, Card, Badge, Tabs,
Accordion, Menu trigger, Pagination current, Alert (border/shadow/radius +
Pagination tint only). Inherits to descendants; nested quiet harmless; **no
nested un-quiet reset** — one voice per region, punch children go outside.
Fixed punch exceptions both voices: Toast, skip link. ThemeToggle fixed
quiet hairline both voices (not in override list). New punch components must
join quiet block + lab + smoke or be documented fixed exceptions. Quiet block
carries zero punch tokens (smoke). Dark unaffected (same semantic tokens).

Island contracts: Modal, Table-sort, Tooltip, AuthForm, Tabs, Accordion,
Breadcrumbs, Toast, Menu ship framework-free progressive-enhancement scripts;
upgrade path declared as `<X client:load … />`. Error voice: status ramps
only, never coral for errors; warning `status-warning-*`; success/info reuse
support softs; icon+word always. Interaction: keyboard-reachable (native
preferred), 2px strong `focus-visible` ring, primary hover strong+paper AA,
active press, reduced motion honoured. Icons: Phosphor `phosphor-astro`
2.1.0 MIT (see Icons). Breakout quarantine: neobrutalist demo only in
`src/components/demo/Breakout.astro`, gated `PUBLIC_DS_BREAKOUT="1"` (default
off); core never imports it. Tooling: Astro `outDir ./build` so builds never
wipe committed `dist/tokens.css`.

## Form controls

`Checkbox`, `RadioGroup`, `Switch` (+ `Combobox` below) share one contract:
native input, persistent visible label on full-row 44px target, help/error via
`aria-describedby`+`aria-invalid` (error replaces help, `status-error-strong`
words), 2px `accent-strong` ring on visual, checked accent fill + `accent-ink`
mark, no transitions (reduced-safe), hairline both voices, no new tokens.
Guide `docs/forms.md`; cards `docs/components/{checkbox,radio-group,switch,
combobox}.md`; lab `data-lab="form-controls"` / `data-lab="combobox"`.

| Job | Control |
|---|---|
| Multi-select, consent, select-all parent | `Checkbox` |
| Exactly one of 2–7 options | `RadioGroup` |
| Immediate on/off saving on toggle | `Switch` |
| One of long known list (12+), type-to-filter | `Combobox` |
| One of short list, native menu | `Select` (+ `placeholder` if required) |

- **Checkbox** — `label`/`name` required; `indeterminate` sets native property
  via initializer (only JS here); Space native.
- **RadioGroup** — `legend`/`name`/`options` required (`description`/
  `disabled` optional); native arrows via shared `name`; centre dot shows
  selection (shape, not colour alone); error sets `aria-invalid` on all.
- **Switch** — native checkbox `role=switch` (never button role); label/help
  left, 44×24 track right; not for submit-dependent forms.
- **Combobox** — one of 12+ committed listed values. DOM focus stays in text
  input (`role=combobox`); virtual focus `aria-activedescendant`; arrows wrap
  skipping disabled; Enter commits active (no active → settle like leaving,
  then native submit allowed); Escape closes then clears; Tab/blur/outside
  (incl. onto Submit) commits highlighted/exact or reverts unmatched; reset
  resyncs to select default; `aria-selected` = committed, `.is-active` =
  virtual; polite count status + visible `No matches`; quiet absolute popup,
  44px options, no popup transitions; no-JS = native select, post-upgrade
  select stays hidden form store. Never hijack modifier+arrow/IME.

States: hairline resting/hover (`accent-strong` hover/focus), checked accent,
disabled dimmed non-focusable, error `status-error-strong`. Asterisks
decorative `accent-strong` + visible required note; decorative spans
`aria-hidden`. Validation reuses form-template/AuthForm pattern (summary
`role=group` "There is a problem", never alert; linked inline errors;
persistent `role=status` success) — no separate ErrorSummary component.
Synced to starter (52 single / 142 total).

## Loading states

Four quiet indicators; guide `docs/loading.md` (chooser, motion,
announcements, composition, a11y). Hairline, no punch/new tokens; contrast
80/80. Lab `data-lab="loading"`; cards spinner/skeleton/progress/button.

- **Button loading** — `loading` keeps label/accessible name, replaces leading
  icon with `currentColor` spinner, `aria-busy=true`, effective disabled
  (`disabled || loading`; link coerces to disabled button). Spin slow×4, static
  reduced. Quiet wrapper stays quiet.
- **Spinner** — short waits; `size` sm/md/lg default md, optional `label`:
  decorative `aria-hidden` or `role=status` hidden label; 2px `border` ring,
  `accent-strong` arc, spin slow×4, static reduced.
- **Skeleton** — layout-preserving placeholders text/block/circle, `lines`
  default 1 (100/85/70%); decorative or `role=status`; no animation ever.
- **Progress** — knowable/long waits; `label` required visible, `value` 0–100
  clamped determinate or omitted indeterminate, `showValue` default true;
  `role=progressbar` named by label, value attrs deterministic only, no live
  region (percent `aria-hidden`; put `aria-busy` on region); scaleX slow/
  ease-out, indeterminate slide slow×8, static `translateX(30%)` reduced.
  Loading loops are the only auto-looping motion. Never fake %, stack
  spinners, shimmer, or Toast-as-loading.

## Alerts

Persistent inline banner staying where the message belongs — distinct from
Toast (transient), ErrorState (region/page failure), form summary
(validation). Guide `docs/alerts.md`; card `alert.md`; lab `data-lab="alert"`.
`tone` info/success/warning/error default info; `title` required
(`headingLevel` 2/3/4 default 3, `aria-labelledby`); optional `body`; `role`
omit static, dynamic info/success `status`, dynamic error/urgent warning
`alert` (never default alert); `dismissible` default false + `dismissLabel`
default `Dismiss alert` (44px button; hides, dispatches bubbling
`ds:alert-dismiss`, focus to next focusable/`main`; no auto-dismiss); `actions`
slot (one primary max); generated unique id. Surface: punch paper frame
(`border-punch`, `radius-punch`, 3px shadow, `paper-raised`) + 2rem tinted
chip (info/success soft + `accent-ink`; warning/error soft + strong title);
body muted; icon+words never colour alone. Quiet override hairline/
`radius-card`/no shadow. No transitions; AA 80/80.

## Theming

Resolution in `Base.astro`: `<meta name="color-scheme" content="light dark">`
first, then blocking inline pre-paint script in head (after meta, before
title/body) resolving stored `ds-theme` (`light`|`dark`, else System) or
`prefers-color-scheme: dark` (try/catch guarded). Sets `data-theme-mode`,
toggles `.dark`, updates meta — before paint, no FOUC. `theme.css` maps meta
via `:root:has(> head > meta[name="color-scheme"][content="dark"])` narrowed
color-scheme so scrollbars/native controls match; token flipping only via
`.dark`. No JS → light tokens. Legacy Base `dark` prop = initial server class
only (pages don't pass it). Guide `docs/theming.md`.

`ThemeToggle`: `label` default `Theme`, System/Light/Dark native buttons in
`role=group` (`data-theme-option`, `aria-pressed`; never `role=switch`).
Fixed quiet hairline both voices, selected `accent-soft`+bold `accent-strong`,
44px targets, 2px ring, no transitions. System default follows OS (media
listener while active); Light/Dark persist `ds-theme`, System removes key;
`storage` syncs tabs; changes emit bubbling `ds:theme-change` `{mode,theme}`
updating `html.dark`/`data-theme-mode`/meta. Images: semantic tokens only;
transparent/`currentColor` SVG or `.dark`-swapped paired rasters (picture
`prefers-color-scheme` follows OS only, won't track manual override); same
alt both versions; no baked backgrounds.

## Icons

`Icon.astro`: bounded 60 kebab-case names, six groups — Navigation (12),
Actions & controls (21), Content & media (6), Connection & account (10),
Status & feedback (7), Data & commerce (4) — explicit static imports/fixed map
(no dynamic imports, nothing outside set). Props `name`, `size` default 20,
optional `label`. `currentColor` via semantic tokens, single Regular weight
(Phosphor 2.1.0, MIT); ladder 14/16/18/20/24 (+12 dense contexts). Decorative
`aria-hidden` beside text; `label` only standalone informative → `role=img`
`aria-label`; icon-only controls carry name on owner (`ariaLabel`/
`triggerLabel`) + Tooltip, ≥44px targets; prefer visible text for primary
nav/actions. Status = icon+word, consistent meaning (WCAG 3.2.4), non-text
3:1+ (1.4.11) in 80/80. Mapping/chooser: `docs/icons.md`; card `icon.md`; lab
`data-lab="icons"` 60 tiles.

## Mobile navigation

`Header` pattern responsive: below 56rem (md) non-modal in-flow disclosure;
≥56rem desktop row (`display: contents`). Guide `docs/navigation.md`; lab
`#lab-mobile-nav`. Toggle: optional `navLabel` default `Primary`; real button
`aria-expanded=false`, `aria-controls` unique panel id, `hidden` until
enhanced; visible Menu/Close text (icons decorative) — never icon-only.
Voice: quiet hairline pill 44px fixed both voices. Panel
(`.ds-sitehead__panel`) wraps Nav + optional actions (only if present); narrow:
full-row, stacked 44px links, current `accent-soft`+bold `accent-strong`
(tint+weight), actions below hairline (CTA moves in, max one primary). Site
nav stays nav landmark/list/anchors — never `role=menu` (Menu is actions).
No-JS: toggle hidden, panel visible (stacked/inline). Script binds once,
closes on Escape (focus→toggle), outside click, focusout leaving header, link
activation, crossing 56rem; no trap/scroll-lock/backdrop/animation. No new
tokens; selected pair 8.50:1/7.33:1 in 80/80; 360px-safe.

## Table enhancements

Guide `docs/table.md`; lab `#lab-table` enhanced demo. Scroll region: labelled
focusable wrapper (`role=region`, `tabindex=0`, caption-named, fallback
"Scrollable table"), 2px `accent-strong` ring; >4 visible columns
`ds-table--wide` (`min-width:40rem`) scrolls inside region. No card reflow/
sticky header default. Columns: `align start|end`, `tabular` (`tabular-nums`);
quantitative = `end`+`tabular`, units in header. Sorting: real header button,
no initial `aria-sort`; sets `aria-sort` active header only, reorders body
rows stable numeric-aware (incl. formatted currency), focus stays, hidden
polite "Sorted by <column>, <direction>, N rows" — never live on table.
Selection: `selectable`+`rowIdKey`/`selected` leading native checkboxes,
header select-all indeterminate (rendered scope), `Select row <id>` labels,
44px hit areas, selected row `accent-soft` (8.50:1/7.33:1 in 80/80), polite
count, bubbling `ds:table-select` `{selectedIds,count}`. Row actions:
`rowActions`+`rowActionsLabel` default `Actions` trailing column, quiet
icon-only Menu/row 44px, `${label} for ${rowLabel}`; `ds:menu-select` proxied
as `ds:table-action` `{rowId,actionId,label}`; page actions stay PageHeader.
States compose around table (Skeleton polite `aria-busy`, EmptyState,
ErrorState) — never inside; no shimmer/spinner-in-table.

## Brand assets and Base metadata

Guide `docs/brand.md`. Mark: punch dot tile — rounded paper tile (64 viewBox)
paper `#fbf8f5`, 4-unit plum keyline `#30203a`, coral `#ff708f` dot centred;
dark chrome swaps tile `#241a2e`/keyline paper, dot unchanged. Clear space =
dot radius; min 16px (favicon) / 32px (UI). Header mark = coral dot beside
wordmark. Nine local assets in `public/` (no external requests/tokens): 64
adaptive `favicon.svg`, 32 `favicon.ico`, 180 apple-touch, 192/512 any +
512 maskable (mark in central 80%), `site.webmanifest` (Trio + Punch / start
`/` / `browser`), 1200×630 `og-card.svg` master + `.png`. OG card: paper,
2px inset keyline, version-free eyebrow, headline + trio swatches + dot tile;
default alt `Trio + Punch — warm paper, plum ink, and a little punch.`
Edit SVG copy, re-render PNG 1200×630 to adapt.

`Base.astro` head: defaults title/description/lang `en`/canonical?/image
`/og-card.png`+alt/siteName `Trio + Punch`/type `website`/token-derived
`themeColorLight/Dark`/1200×630/legacy `dark` seed. Absolute-only URLs
(`Astro.site` base or absolute input; http/https only; else no tags — never
relative/localhost). Order: charset, viewport, color-scheme, pre-paint
script, title, description, conditional canonical, theme-color pair,
icons/manifest, OG, conditional image + Twitter sets only when image
resolves (no site → no `og:image`/`twitter:card` in built pages). **Page
rule: every page overrides `description` + `siteName` always (and
`canonical` when URL known); replace `image`+`imageAlt` together or keep
default card+alt paired.** Lab `data-lab="brand"`; synced (142/52); contrast
80/80.

## Content voice

`docs/content-voice.md` is the single synced copy source: plain, direct,
unhurried, quietly warm; contexts hero/UI/forms/loading/errors/empty/
destructive/404. Mechanics: sentence case; no exclamation; `…`; Oxford comma;
em dash title-separator only; en dash ranges; numerals/dates/currency
(`December 18, 2026`, `5:30 p.m.`, `$180`, `$1,500`). Formulas: error cause+fix,
empty situation+next, `Loading [thing]…`, success ≤4 words, confirm verb+
consequence, warning/info fact+next, 404 causes+recovery. Shipped canonical
strings, AI-tell blocklist, verbatim copy bank, QA checklist in guide. Smoke
190 covers content voice guide sections and mechanics, content voice formulas
and canonical examples, content blocklist and copy bank, and content voice
starter sync and docs links.

## Imagery and data visualization

Guides `docs/imagery.md` + `docs/data-viz.md` (synced 142/52). No new
components/assets; charts inline SVG/HTML from data tokens. Smoke 190,
contrast 80/80 covers imagery policy and ratios, data-viz tokens and contrast,
chart accessibility and table alternative, imagery and data-viz docs and
starter sync.

**Imagery:** evidence over decoration — type/colour/structure led, writing
carries facts, images only real/explanatory. Allowed: licensed real photos,
honest real-UI screenshots, token-redrawn diagrams. Refused: staged stock as
candid, AI/manipulated as real, gradient/glow/blob/3D, emoji/clipart/stickers,
people line-illustrations, baked-in text, watermarked/unlicensed. Source/
license/consent check pre-ship. Quiet frame: 1px `border-border`,
`radius-card`, no punch shadow, nothing overlaid. Ratios 16:9, 2:1, 3:2, 4:3,
1:1 via `width`/`height`/`aspect-ratio`. Alt by purpose (`alt=""` decorative;
informative ≤2 sentences, never "Image of"/photographer/caption-repeat;
linked-image alt = destination); informative figures get `figcaption` +
credit. Perf: local AVIF/WebP+fallback, `srcset`/`sizes`, lazy below fold,
`decoding=async`, <500KB, no autoplay/hotlinks. Dark: paired assets via
`.dark` same alt, or token SVG (`currentColor`, transparent).

**Data roles** (`--color-data-*: var(--data-*)` → `ds:bg/fill/stroke-data-*`;
primitives `#3f57b8/#a9bbff/#0e6a55/#7fe6cb` never consumed directly; +32
chart pairs at 3:1):

| Token | Light | Dark |
|---|---|---|
| `data-1` | `#7a0e35` 10.22:1 | `#ffb3c6` 9.92:1 |
| `data-2` | `#3f57b8` 6.08:1 | `#a9bbff` 8.90:1 |
| `data-3` | `#0e6a55` 6.18:1 | `#7fe6cb` 11.16:1 |
| `data-neutral` | `#6b5a78` 5.91:1 | `#c4b3cc` 8.45:1 |
| `data-seq-1` | `#b81f4d` 5.94:1 | `#f06085` 5.32:1 |
| `data-seq-2` | `#9c1743` 7.58:1 | `#ff708f` 6.31:1 |
| `data-seq-3` | `#7a0e35` 10.22:1 | `#ffb3c6` 9.92:1 |
| `data-seq-4` | `#57233a` 11.63:1 | `#ffdbe4` 13.08:1 |

(on paper; paper-raised pairs in `docs/data-viz.md`, all ≥3:1, text 4.5:1.)

**Chart rules:** categorical cool-first order `data-2` → `data-3` → `data-1`,
max 3 + Other (`data-neutral`); never cycle/invent/rainbow; status colours
never series.
Sequential = `data-seq-1..4` flat labelled steps, paper gap, never encoded
gradient. Colour never alone (1.4.1): direct labels or position/dash/marker/
pattern; marks 3:1 (1.4.11), adjacent text 4.5:1. Title = takeaway + one-
sentence summary; bars zero-baseline; units in labels; tabular numbers;
hairline axes. Refuse pie/donut >3, 3D, gradient fills, mark shadows, dual
axis, animated reveals, hover-hidden essentials. Every chart: accessible
name/description + semantic HTML data-table alternative, `figure role=img`
`aria-labelledby`/`aria-describedby`.

## Do's / Don'ts

Do: semantic tokens only, rebuild after edits; type-role classes/vars +
measures; semantic headings (one h1, no skips, role class ≠ tag); amp via
ramp, supports fixed; `.dark` on html, mobile/paper-first; `npm run contrast`
after colour changes; `data-voice="quiet"` calm regions (one voice/region);
Alert persistent-only (static omit role, dynamic live opt-in, no auto-dismiss,
≤1 primary); motion by job ease-out (ease-in exits only); skip target main on
every page; dense = quiet + tabular right-aligned; Tabs 2–6 automatic
activation; Accordion all-closed, one heading level; Breadcrumbs deep (3+)
only, current unlinked; Pagination real links below tables/results; Toast
singleton confirmations (errors persist); Menu APG action menus only;
Tooltip on real named triggers only; AuthForm labelled summary pattern,
identical wording, generic server failure; status icon+word, `danger` first;
homepage real specimens, coral scarce, one ink band; layout primitives,
one container/section.

Don't: primitives in components; hues/fonts outside closed sets; invented
radii/shadows; hardcoded durations/easings or raw type literals; tag-for-size;
hand-edit `dist/` or add `tailwind.config.*`; copy Atlassian/Fluent/Material/
Carbon code/assets/patterns; bypass `Icon.astro`; positive `tabindex`;
hide skip link (`display:none`); compact variants or <24px targets; mixed
voices/un-quiet resets/undocumented punch exceptions; side-by-side Tabs,
disabled/wrapped Tabs; disabled Accordion sections or arrow handlers; flat-
site/session-history/linked-current/wrapped Breadcrumbs; step-flow Pagination,
interactive ellipsis, button nav; Toast for validation/legal/time-sensitive,
focus moves, colour-alone, coral success/info; Menu for site nav, submenus,
nested controls, Tab trap; AuthForm alert+focus double-announce, pre-submit
validation, email-existence leaks, disabled submit; Tooltip static/disabled
triggers, interactive bubble, timed/focus-moving Escape; homepage blobs,
identical card trios, autoplay, external/emoji imagery; coral for errors,
decorative status, `danger-solid` default, warning-as-error; nested
containers, breakouts, invented widths, device breakpoints, measure overrides.

## Content primitives

Avatar, Divider, Link, Figure — structure without objects. Guide
`docs/content-primitives.md`; lab `data-lab="content-primitives"`; notes in
`docs/accessibility.md`. No new tokens/assets; 80/80; no transitions.

- **Avatar** (`ui/Avatar.astro`): 1px `border` frame on `paper-raised`,
  pill circle / `radius-card` square; sm/md/lg/xl 24/32/40/48px (md default).
  Initials (first+last word letters) `accent-strong` on `accent-soft`,
  `aria-hidden`; photo `cover` lazy/async, broken → `is-fallback` initials
  same size. Initials-only: `role=img`+`aria-label=name`; photo alt defaults
  `name`; `decorative` hides (name read once). Never interactive; no dot/badge.
- **Divider** (`ui/Divider.astro`): 1px hairline both voices. Horizontal =
  native `hr.ds-divider`; vertical = `role=separator`
  `aria-orientation=vertical`, stretched. `decorative` → `aria-hidden`. No
  labels/variants/baked margins (layout spaces; dividers separate, borders build).
- **Link** (`.ds-link`, no component): always underlined `accent-strong` 1px,
  0.18em offset, skip-ink; hover/focus 2px + 2px ring; `:visited` same colour.
  Text names destination (never "Click here"/bare "Learn more"); same window;
  optional decorative `external-link` icon. Button = action, Link = navigation.
- **Figure/media** (`ui/Figure.astro` + `.ds-figure/.ds-media`): hairline,
  `radius-card`, `overflow:hidden`, no shadow. Ratios `--16x9/2x1/3x2/4x3/1x1`
  reserve space; `fit cover` default / `contain` diagrams. Requires `src`,
  deliberate `alt`, `width`, `height`; optional ratio/caption/credit/lazy
  (eager hero only)/async/`srcset`/`sizes`. Caption below frame
  (`Photo: {credit}`), never replaces alt.

Catalog 45/46 (cards avatar/divider/figure/combobox); starter 142 (52 single).
Smoke 190 covers avatar and divider contract, link and figure styles, content
primitives lab and docs, content primitives catalog and starter sync.

## Component catalog (agent-facing)

- Astro files are API source: `export interface Props` parsed by
  `scripts/build-catalog.mjs` (brace-balanced) → names/types/required in order.
- `catalog/components.meta.json` is curated guidance (all 45): summary,
  variants, states, events, tokens, accessibility, useFor, avoid+instead,
  slots, example. Never invent props/events/variants in meta.
- Generated, never hand-edit: `components.json` + `docs/components/{slug}.md`
  via `npm run catalog:build`; `npm run catalog:check` byte-verifies. DESIGN
  = human contract/rationale; catalog = agent index. Smoke re-parses sources,
  asserts manifest match + 45 files + card sections; starter ships both.

## Audit + definition of done

`scripts/audit.mjs`: portable zero-dependency audit (Node builtins only)
scanning `src/` (.astro/.css/.js/.mjs/.ts). Exports `audit({root})` +
`auditFiles({root,files})` (pure; smoke fixture uses it). CLI `npm run audit`,
`npm run audit:starter`, `--json`, `--strict` (warnings fail). Zero errors to
ship; warnings fixed or explained. Disk scan excludes `src/pages/design.astro`
(lab literals) and `src/components/demo/` (Breakout). Current: root 54 files
0/0, starter 55 files 0/0. Rules (14 errors + 2 warnings): `hard-coded-color`,
`arbitrary-value`, `bare-ms`, `raw-type`, `raw-control`, `image-alt`,
`unresolved-import`, `page-base`, `page-title`, `page-landmarks`, `page-main`,
`page-h1` (PageHeader/hero/ErrorState `headingLevel` 1 count), `base-shell`,
`reduced-motion`, `quiet-wrapper` (warning), `broken-anchor` (warning). Full
table in `docs/definition-of-done.md`.

DoD (`docs/definition-of-done.md`): automated gates (tokens+contrast 80/80 if
tokens changed; audit 0; build; repo smoke/catalog/starter/doctor;
`impeccable detect` when available else noted unrun; rerun after fixes);
manual a11y (keyboard/focus, skip, landmarks, one h1/order, alt, labelled
forms linked errors, overlay focus, reduced motion, 360px/200%, light+dark
AA, ≥24px aim 44px, status icon+word); manual visual/content (tokens/roles/
primitives, punch/quiet, coral scarcity, danger-solid final-only, no AI tells,
real copy, samples labelled→replaced); AI audit loop (gates → fix errors then
warnings → inspect rendered widths/modes/zoom/keyboard/motion → record
findings + every unrun check; extend audit+smoke on gaps). Never done with
failing/unrun checks outstanding. Starter syncs audit + DoD; smoke 190
includes clean audits + synthetic fixture hitting all 16 rules.

## Benchmark suite

Fresh-project acceptance: fresh `starter/` + brief + agent + playbook → functional,
accessible, on-system page. `benchmarks/README.md` + rubric + briefs
01 marketing (`index.astro`), 02 content (`guide.astro`), 03 settings form
(`contact.astro`), 04 data table (`orders.astro`). Harness
`scripts/benchmark.mjs` (`npm run benchmark`): `prepare` copies starter fresh
(excl. node_modules/.astro/build/dist-ssr) + writes `BENCHMARK_BRIEF.md`;
`check --json` audits + diffs vs starter. Evaluator builds + contrasts +
scores rubric copy. **Repo-only** (not synced; starter stays 142).

Rubric: hard gates (audit 0, build 0, contrast 80/80, only allowed file) pass/
fail required; rule adherence /10, accessibility /10, visual /8, tweaks counted
separately. Verdicts DONE (0), DONE-1 (≤2 minor), NEEDS WORK (gate fail/
blocker/major/>2).

Baseline `benchmarks/results/2026-12-18-baseline.md`: 4 runs pass hard gates,
0 blockers/majors, 5 minor tweaks (4 DONE-1); gaps fed back (broken-anchor
rule, Select placeholder + Table row-slot playbook notes, brief 04, typo).
Browser/keyboard visual passes **not run** (source/HTML only, contrast
inherited 80/80) — recorded explicitly. v1.4 rerun
`benchmarks/results/2026-12-19-v1.4.md` (starter v1.3.1, 142 files, `ccf91bf`):
4/4 hard gates, 0 blockers/majors, 8 required minors (2/run, 4 DONE-1) + 9
optional polish separate; critique 31/40, 30/32, 35/40, 32/40 (all degraded
single-context); detector 17 warnings, 0 genuine / 11 false-positive / 6 exempt.
Fixes fed back: numeric-aware Table sort, Base metadata overrides (smoke +
brand guide + templates), playbook/template guidance; smoke 190 unchanged;
catalog 45/46; starter 142. Unrun per run: live browser/keyboard/360px/200%/
dark/reduced/screen-reader/snapshot, URL scan, full critique synthesis;
contrast inherited root 80/80 only. Same verdicts as baseline = deeper
evidence, not measured regression. Append dated results only, never edit history.

## Governance and lifecycle

`docs/governance.md` (Option A: SemVer + release-when-ready + human changelog).
Current `1.4.0`. SemVer: MAJOR incompatible public contracts (remove/rename
token/class/prop/component/pattern/template, restructure paths, breaking
defaults; deprecated removal only here + migration note); MINOR backward-
compatible additions (new component/token/prop/variant, deprecation+alias);
PATCH compatible fixes (values, contrast/focus/layout, docs/copy) with no new
public contract. Stamps move together: `VERSION`, root package (+lock),
DESIGN frontmatter, changelog heading, `components.json systemVersion`,
homepage/lab. `Unreleased`→dated; released entries never rewritten; no
changelog → no ship.

Cadence: release when useful + all gates pass; no empty bumps. Gates:
tokens:build (if changed), contrast 80/80, smoke 190/190, browser 24/24,
catalog:check 45/46, starter:check 142 (52 single), check:site 8/0, audit 54
0/0 + starter 55 0/0, builds 8+8, doctor clean. Record decision on bead;
verification → `docs/history/verification-log.md`. Never release on red.

Maturity: `Stable` default shipped (guide+card+lab+smoke+audit+contrast).
`Deprecated`: marked docs/card/changelog with replacement + removal target,
works ≥1 MINOR via alias, removed next MAJOR only. `Proposed`: beads only,
never shipped. No experimental/beta channels, no flagged starter components.
Deprecation announced in MINOR, shimmed, removed MAJOR with migration note —
never silent/PATCH/MINOR removal. Legacy motion aliases deprecated through
v1.x, removal no earlier than `v2.0.0`.

Proposals: one bead front door — problem+evidence, existing checked, reuse/
scope, alternatives + clickable mockup for visual/behaviour decisions,
MAJOR/MINOR/PATCH impact, a11y/voice/imagery/data-viz implications,
files/docs/lab/smoke, migration plan, scope+gates. Bead = decision record
(Option A/B, approvals, date); summaries in verification log + changelog; latest
dated decision wins, old never silently rewritten. Owner decides core/breaking/
deprecations/releases; DoD gates cannot be waived locally. Local exceptions:
consumer's own `docs/local-exceptions.md` (rule, reason+affected users/pages,
alternatives tried, compensating behaviour + WCAG AA recheck with audit green,
named owner, expiry ≤90 days/next release, migration plan). Never edit copied
files in place or fork silently; review before expiry.

## Browser tests

Root-only zero-dependency Chrome/CDP harness (`scripts/browser-test.mjs` +
`tests/browser/`; no Playwright/Puppeteer dependency). Drives system Chrome/
Chromium via CDP WebSocket (Node 22+; `CHROME_PATH` overrides), serves static
`build/` on 127.0.0.1. Isolated context per test (`Target.createBrowserContext`);
uncaught page exceptions fail. Guide `docs/browser-tests.md` (synced 142/52,
smoke 190).

`npm run test:browser` builds then runs 24/24 = 16 interactions + 8 visual
baselines; `test:browser:update` regenerates baselines (review every diff).
Interactions use real keyboard/mouse, assert focus/ARIA/events
(`ds:menu-select`, `ds:table-select`, `ds:table-action`, `ds:toast`). Visuals
emulate `prefers-reduced-motion: reduce`, disable transitions/caret, byte-
compare PNGs `<name>-<platform>-chrome<major>.png` (current `darwin-chrome159`:
home-light/dark, home-mobile-light, lab-tabs-light/dark, lab-table-light,
form-template-light/dark). Baselines platform/Chrome-major specific — never
edit to hide regressions. Known limit: synthetic Tab wrap in native dialog
(Chrome 159 CDP falls to body); test verifies controls reached, modal stays,
Escape closes, focus returns. Manual keyboard/AT/200%/touch still required.
Harness/tests not synced; guide + portable recipe synced.

## Generated-site quality

Automated DoD gates plus, when available, Impeccable detector + critique
scorecard in `docs/site-quality.md` (synced 142/52). Critique scores Nielsen
10 heuristics /40 (0–4 each; `n/a` only with reason, renormalised, banded
90%+ Excellent, 70%+ Good, 50%+ Acceptable, 30%+ Poor, <30% Critical);
findings P0 blocking/P1 major/P2 minor/P3 polish. Workflow: audit 0 → build →
`npm run check:site` 0 → contrast if colour changed; `impeccable detect src/`
+ URL scan when available; triage genuine/false-positive/exempt; manual pass
(360px, 200%, keyboard, reduced, dark, screen-reader spot-check); full
critique at milestones only. Deliberate exemptions recorded once, never
silenced: `cream-palette` (paper `#fbf8f5`, 80/80), `overused-font` (Inter
body, closed pair), `tight-leading` (display/h1/h2 roles), `kicker-above-heading`
(single eyebrow), short-eyebrow `all-caps-body`. `Progress` uses
`transform: scaleX` — a `layout-transition` hit there is genuine, not exempt.
Benchmarks record critique/detector separately (rubric Section F); genuine
P0/P1 → NEEDS WORK, never folded into B/10+C/10+D/8. An illustrative internal
2026-12-19 homepage+/design review scored 30/40 Good (degraded single-context;
no snapshot committed) — reference only, not a gate. Unrun/unavailable checks
named explicitly, never claimed.

## Tooling

- Generator Style Dictionary v4 (`sd.config.js` + `scripts/assemble-tokens.mjs`);
  v4 `css/variables` + `outputReferences` keeps amp knob one line. Rebuild
  `npm run tokens:build`. Benign "filtered out token references" warning for
  light file (dark resolves same dictionary); every var resolves (smoke).
- Stack: Astro 7.3.2, Tailwind 4.3.3 (`@tailwindcss/vite`, `prefix(ds)`,
  `@custom-variant dark`), impeccable 4.1.0 (`doctor` clean).
- Checks: `tokens:build` · smoke 190 · `contrast` 80/80 (48 text 4.5:1 + 32
  chart 3:1) · `audit` 54 0/0 · `audit:starter` 55 0/0 · `check:site` 8 pages
  0 findings (root+starter) · `starter:sync` 142 (52 single) · `starter:check`
  byte parity · `test:browser` 24/24 (+`:update`, review diffs) ·
  `catalog:build/check` 45/46 · `benchmark` harness. Grep clean: no
  `tailwind.config.*`, no other-system references.

## Lab

Homepage `/` (`src/pages/index.astro`); lab `/design`
(`src/pages/design.astro`) renders every component/variant: colour trio,
buttons/badges/icons, cards, nav, fields, sortable table, modal+tooltip
(real triggers, no wrapper tab stop), auth form, empty/error, status-colour,
type-scale (8 roles + measures), layout, spacing/shapes, motion (static +
hover/click samples, no auto-loop), focus-order, density (quiet tabular),
dark band, quiet-voice, Tabs, Accordion, Breadcrumbs, Pagination, Toast,
Menu, form-controls, Combobox, loading, Alert, theming, icons, imagery,
data-viz, content-primitives, brand, mobile-nav, table enhancements, section
recipes + template demos. Lab intentionally shows literal values/raw demo
controls (audit-excluded). Historical ratios/counts in archived Verification
records are dated values, not live matrix — live: `docs/accessibility.md`
(80/80 AA).

## Verification history

Historical verification records live in `docs/history/verification-log.md`
(repo root only, not synced into starter). That archive preserves every
pre-compaction verification record from this file, plus dated pass records.
Current contract is this file at v1.4.0; current gate state is Overview
counts (smoke 190/190, contrast 80/80, browser 24/24, audits 54/55 0/0,
catalog 45/46, starter 142 files, builds 8 pages each).
