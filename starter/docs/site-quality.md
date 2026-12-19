# Generated-site quality

Quality for a generated site is not one score. It is the automated gates in
[`docs/definition-of-done.md`](definition-of-done.md) (audit, build, contrast,
and the manual/browser checklists there), plus — when available — the
Impeccable detector and an Impeccable critique review of the rendered pages.
`npx impeccable` is optional: where it is unavailable, say so as an unrun
check in the report. Never imply coverage that did not happen, and never
present an unavailable critique or detector pass as a pass.

This guide is the scorecard for the critique half of that picture. It is
synced into the starter and applies unchanged to generated Trio + Punch
pages. Benchmark runs (design-system repo only; `benchmarks/` is not
synced into the starter) record the same evidence separately in
`benchmarks/rubric.md` Section F — the two scores are never folded together.

## Scoring

Score the page against Nielsen's 10 usability heuristics, 0–4 each:

- **Full total `/40`** is reported only when all 10 heuristics are scored.
- **`n/a`** is allowed for a heuristic that genuinely does not apply (for
  example flexibility on a pure marketing page), but only with a one-line
  reason. Renormalise to `4 × scored` and read the band by percentage:
  **90%+ Excellent, 70%+ Good, 50%+ Acceptable, 30%+ Poor, below 30%
  Critical**. For a full score these percentage bands are the raw ranges
  36–40 Excellent, 28–35 Good, 20–27 Acceptable, 12–19 Poor, 0–11 Critical
  (out of /40). Example: 24/32 (two heuristics `n/a`) = 75% — Good.

Severity for individual findings:

- **P0 blocking** — task cannot be completed, data loss, or an accessibility
  blocker. Fix before anything ships.
- **P1 major** — a real usability or accessibility defect. Fix before release.
- **P2 minor** — friction worth fixing; may ship with a recorded decision.
- **P3 polish** — cosmetic or optional improvement.

A full critique synthesises **two independent Impeccable assessments**: a
design review of the page as designed, and detector/browser evidence from
the rendered page. When only one context was available (degraded,
single-context review), label the record as degraded — do not present it as
the full two-assessment synthesis.

Reference point only, not a gate: an illustrative internal 2026-12-19
review of the public homepage + `/design` scored **30/40 (Good)**
(degraded single-context; no `.impeccable/critique/` snapshot committed) —
not a stored benchmark record. A generated page is compared with that
reference and with its own previous scores, not held to the showcase number.

## Review workflow

1. **Automated gates first.** `npm run audit` must report 0 errors, then
   `npm run build` must exit 0. Run `npm run contrast` when colour tokens
   or colour use changed.
2. **Detector (when available).** Run `npx impeccable detect src/` for the
   source scan and a URL scan against the dev server for the rendered
   page. Record the detector version (`npx impeccable --version`) and the
   rule count for that installed version (from the installed package or
   its output — e.g. 61 rules for Impeccable 4.1.0); rule ids and counts
   can drift across versions, so record the version used.
3. **Triage every finding** as genuine, false positive, or exempt
   (deliberate flag, below). No finding is silently ignored.
4. **Manual/browser pass.** Check at 360px, at 200% zoom, keyboard-only,
   with reduced motion, in dark mode, and a screen-reader spot-check of
   the page's main tasks.
5. **Full critique at milestones.** Run the full `$impeccable critique` at
   milestone or page-complete points and after major restructuring — not
   for every nit. Score it with the heuristics table below.
6. **Fix and rerun.** Fix P0/P1 findings, rerun the affected gates and
   detector pass, and record the score and trend. Record every unrun check
   explicitly (unavailable, unrun, or out of scope with a reason).

## Heuristic checks

Apply each heuristic to the generated page as shipped. Score 0–4; use `n/a`
only with the one-line reason required above.

| # | Heuristic | Check on a generated Trio + Punch page |
|---|---|---|
| 1 | Visibility of system status | Current page is marked (`aria-current`, Breadcrumbs where the trail is deep). Async waits are labelled: Button `loading`, `Spinner`/`Progress` with a label, static `Skeleton`. Persistent confirmation is a persistent status, not toast-only. A data list shows its count and filter state. |
| 2 | Match between system and real world | Labels come from the brief, in plain sentence-case, verb-first wording; jargon is defined where it first appears. Dates, numbers, and units use expected formats. DOM order matches visual order. |
| 3 | User control and freedom | Escape closes overlays, menus, and mobile navigation and returns focus. Cancel, back, and home exits exist. Filters and search are clearable. The 404 page offers a primary home path. No traps, auto-redirects, or feedback that exists only as a disabled submit button. |
| 4 | Consistency and standards | The same shipped component is used for the same job everywhere (see the playbook chooser) and the same action word is used for the same action. Tokens and type roles only — no raw values. Pages share the `Base`/`Header`/`Footer` shell. |
| 5 | Error prevention | Required `Select` starts with an empty-value placeholder option so no real choice is preselected. Fields use the correct `type` and `autocomplete`. Destructive actions use `danger` (outline) by default and `danger-solid` only at final confirmation, naming the consequence. Sensible defaults never preselect a real user choice. |
| 6 | Recognition rather than recall | Labels are persistent and visible — never placeholder-only. Icon controls carry text, or `ariaLabel`/`triggerLabel` plus a `Tooltip`. Related links are grouped. Field help is visible where the user needs it. |
| 7 | Flexibility and efficiency of use | `Tabs` support arrows/Home/End, `Menu` supports typeahead, `Accordion` supports Enter/Space, and `Pagination` uses real links. A `Table` offers the selectable/`rowActions` bulk path where bulk work is real. `n/a` is allowed on a pure marketing/content page, with a reason. |
| 8 | Aesthetic and minimalist design | One primary action and one coral focal element per view. At most one ink band. Every section earns its place. No three identical cards — use `FeatureRows` editorial rows. At most four competing options per decision point. |
| 9 | Help users recognise, diagnose, and recover from errors | An error names what failed and how to fix it, with `aria-invalid`/`aria-describedby`, a focused summary, preserved input, and clearing on edit. Empty is not Error (`EmptyState` vs `ErrorState`). Auth failures are generic. No error codes, jargon, or blame. |
| 10 | Help and documentation | Field help is present where needed. `FaqSection`/`Accordion` carry 5–8 real questions. A task-focused contact/support path exists. Deep content has a table of contents. A pure landing page with no help surface scores low here or records `n/a` with a reason. |

### Cognitive load check

Count how many of these eight failure signs are present; **0–1 failures is
low load, 2–3 moderate, 4+ high**:

1. Competing focus — more than one thing asks for attention at a time.
2. Unchunked mass — related items are presented in groups of more than
   four.
3. Scattered grouping — related controls and links are separated.
4. Weak hierarchy — the important thing is not visually first.
5. Simultaneous jobs — the page asks the user to do several jobs at once.
6. Too many options — more than four options at a decision point.
7. Working-memory burden — the user must remember information from one
   place to apply it elsewhere.
8. Everything at once — detail is shown all at once instead of on demand
   (`Accordion`, `Tabs`).

Walk the page once as each persona that plausibly uses it — first-timer,
power user, keyboard-only user, screen-reader user, stressed user, mobile
user — and note where each persona would stall.

## Detector triage

Run the detector, then triage every finding. Genuine findings are fixed or
recorded at P0–P3. Common genuine Trio + Punch findings:

- **line-length** — prose past `--measure-prose` (65ch) or a lede past
  `--measure-lede` (55ch). Apply the measure tokens.
- **cramped-padding** — inspect the rendered wrapper before fixing; some
  hits are clamp false positives. Fix real tight wrappers only.
- **layout-transition** — animating `width`/`margin` instead of
  `transform`/`opacity`. The `Progress` component's width transition is a
  known system-level item (below), not a page defect.
- **side-tab** / coloured border on rounded cards — punch is a full 2px ink
  frame, not an accent strip on one edge.
- **marquee** / auto-loop tickers — banned; motion responds to the user.
- **all-caps-body** on paragraphs, **nested-cards**, **monotonous-spacing**,
  **gray-on-color**, **low-contrast**, **skipped-heading**, **tiny-text**,
  **justified-text**, **oversized-h1** — fix the genuine cases; they are
  usually real defects the audit cannot see.
- **em-dash-overuse** — em dash is a title separator only in this system.
- **marketing-buzzword** and **repeated hero eyebrow-chip** — rewrite the
  copy; one meaningful eyebrow per page, not a chip over every heading.

### Deliberate Trio + Punch flags

These detector hits are deliberate system choices. Document each once,
keep the exemption narrow, and never silence them by editing system
files. Record each exemption in the consuming project's
`docs/local-exceptions.md` (see [`docs/governance.md`](governance.md) for
the register format: rule, reason, scope, owner, review date, migration
plan). If the installed Impeccable version supports a project ignore
configuration or inline comment syntax documented for that version, apply
that documented mechanism in project files only; otherwise the
`docs/local-exceptions.md` entry (and triage note) is the record. The
exemption table below is the summary form of that record.

| Rule | Why it fires | Scope of the exemption | Owner | Review date |
|---|---|---|---|---|
| `cream-palette` | Brand ground is cream paper `#fbf8f5` | Page background only; all pairs still pass 80/80 contrast | Design-system maintainer | Next minor release |
| `overused-font` | Inter is the body face everywhere | Body text only; Bricolage Grotesque is the second (display) family — the pair is closed | Design-system maintainer | Next minor release |
| `tight-leading` | Display roles use tight leading | `display`/`h1`/`h2` roles only (1.05 / 1.15 / 1.2); body (1.6) and body-sm (1.55) are never tight | Design-system maintainer | Next minor release |
| `kicker-above-heading` | One eyebrow above the page heading | A single meaningful eyebrow via `PageHeader`/hero only — never above every heading | Design-system maintainer | Next minor release |
| `all-caps-body` | Eyebrow labels are uppercase | Short eyebrow labels only, never paragraph text | Design-system maintainer | Next minor release |
| `layout-transition` (Progress) | `Progress` animates its fill width | Tracked system-level follow-up (design-system bead tracker); not a page-authored defect | Design-system maintainer | On fix-coordinating release |

An exemption is a record, not a blanket check: it names the rule, the
reason, the narrow scope, an owner, and a review date.

## Recording template

Record one block per scored page or milestone:

```markdown
- Target: <page/route> · Date: <YYYY-MM-DD> · Context: <two-assessment | degraded single-context>
- Score: <n>/<max> (<band>) · n/a: <heuristic — one-line reason, or none>
- Findings: P0 <n> · P1 <n> · P2 <n> · P3 <n>
- Cognitive load: <failures>/8 failures (<low|moderate|high>) · Personas walked: <list>
- Detector: <version, rule count> · <total> findings (<genuine> genuine,
  <exempt> exempt, <false positive> false positive) — top rules: <rules>
- Exemptions: <rule — reason · scope · owner · review date, or none>
- Unrun checks: <unavailable/unrun checks with reasons, or none>
```

Benchmark runs (design-system repo only) copy the Impeccable lines into
rubric Section F (`benchmarks/rubric.md`, repo-only — not part of the
starter); the full record stays with the generated project.

## Related guides

- [`docs/definition-of-done.md`](definition-of-done.md) — automated gates,
  manual accessibility and visual checklists, AI audit loop.
- [`docs/governance.md`](governance.md) — local exceptions register
  (`docs/local-exceptions.md` in consuming projects) for deliberate flags.
- `benchmarks/rubric.md` (design-system repo only, plain path reference —
  not linked, because it does not ship in the starter) — Section F records
  critique and detector evidence separately from the B–D scores.
