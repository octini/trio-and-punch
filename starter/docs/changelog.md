# Changelog

## Unreleased

- **Colour balance (Option D, design_system-sll).** Original palette unchanged; periwinkle/mint supports now carry ambient colour while coral stays scarce for signals. `Badge` gains `support-1`/`support-2` ambient tag variants; `QuoteSection` and `StatsStrip` gain `surface="paper" | "support-1" | "support-2"` props (light support-soft bands/panels with `accent-ink` text; dark quote bands become inset raised panels). Marketing and sections showcase use a support-2 quote band, support-1 stats (showcase) and support hero badges; content template diagram steps use support tints; the form template sits on a support-1 mat (light) / raised support-1 hairline frame (dark). Lab colour/badges/data-viz sections updated (categorical charts cool-first: `data-2` → `data-3` → `data-1`); docs, playbook and principles updated. No palette or token value changes; contrast stays 80/80; smoke stays 190 checks via extended existing checks.
- **Support guidance refinement (soft first, solid as accents).** Support-soft tints (support-1-soft/support-2-soft) are now the documented default for every support surface and secondary field (bands, panels, tags, pips, markers, table headers, diagram steps, form mats); solid support-1/support-2 fills are reserved for small accent marks (seals, dots, compact icon chips) and never large fills/bands. Token descriptions, DESIGN.md Colour balance, principles, AGENT_PLAYBOOK, accessibility, data-viz, README, design lab note/chips, catalog cards and smoke checks updated. No palette or token value changes; contrast stays 80/80; smoke stays 190 checks; starter synced.
- **Fix: support soft token collision in generated CSS.** Primitive `support-1`/`support-2` keys `soft`/`solid` renamed to `tint`/`fill` in `tokens/tokens.json` so the flattened primitives (`--support-1-tint`/`--support-1-fill`, etc.) no longer collide with the semantic `--support-1-soft`/`--support-1` names. Semantic token names and all values are unchanged; `--support-1-soft`/`--support-2-soft` and the `status-success-soft`/`status-info-soft` aliases now resolve instead of computing to invalid/transparent. `dist/tokens.css` rebuilt; contrast stays 80/80.
- Docs compaction (2026-12-20): historical verification records moved from `DESIGN.md` to `docs/history/verification-log.md` and detailed pre-v1.4 release history moved from this file to `docs/history/changelog-archive.md`. The active contract in `DESIGN.md` and this changelog are compacted. Docs-only change: no runtime, token, component, or baseline changes. Gates are recorded in `docs/history/verification-log.md`.

## v1.4.0 — 2026-12-19

First minor release since v1.3.0: adds the accessible Combobox primitive, the generated-site quality scorecard, a built-site audit gate, release hygiene, benchmark rerun and feedback fixes; additive and backward-compatible with v1.3.x.

- **Fresh-project benchmark v1.4 rerun + feedback fixes.** Four independent runs against starter v1.3.1 (142 files, commit `ccf91bf`, captured before this feedback batch): all hard gates pass, 0 blockers/majors, 8 required minor tweaks (2 per run), 4× DONE-1; optional polish 9 (of 10 P3 findings 3/3/2/2; non-required 3/3/1/2) recorded separately and not counted. Rubric Section F (all degraded single-context): critique 31/40 Good, 30/32 Excellent (93.75%, H5/H9 n/a), 35/40 Good, 32/40 Good; built-HTML detector (Impeccable 4.1.0, 61 rules) 17 warnings, 0 genuine (11 false positive, 6 exempt). Records: `benchmarks/results/2026-12-19-v1.4.md` + `.json`; the 2026-12-18 baseline is retained unchanged. Unrun per run: live browser interactive/keyboard-only/360px/200% zoom/dark-mode/reduced-motion/screen-reader/visual snapshot passes, URL detector scan, full two-assessment critique synthesis (contrast inherited root 80/80 only).
- **Feedback fixes from the v1.4 rerun.** `Table` Formatted numeric-aware sort for formatted currency/number cells (lab currency estimates, currency-sort browser assertion, refreshed `lab-table-light` baseline); Base metadata overrides (`description`/`siteName` always, `image`/`imageAlt` paired when replacing the default OG card) required in `docs/brand.md` and `description`/`siteName` set on all 5 templates with smoke assertions; playbook guidance (metadata, preflight `list-style: disc`, FAQ measure, no lede repeat, quiet dense-work wrapper, Menu `danger` + Table selection, FormCta lede details) and matching template guides (content/marketing/form/data-list/404); smoke extended with existing checks only (190 unchanged); catalog regenerated (45 components / 46 files); starter synced (142 files).

- **Combobox primitive (design_system-c23).** New `src/components/ui/Combobox.astro`: an accessible single-select combobox for one choice from a long known list (12+ options), editable type-to-filter restricted to committed listed values, virtual focus via `aria-activedescendant`, a quiet hairline popup matching Menu, a visible `No matches` row with polite result-count announcements, and a native `<select>` no-JavaScript fallback that stays the form submission store after upgrade. Lab section `#lab-combobox`, a Combobox section in `docs/forms.md`, the playbook chooser/Form rules, and catalog entry (45 components / 46 files; card `docs/components/combobox.md`) ship with it. Browser test `combobox filter & keyboard` joins the suite (24/24 = 16 interactions + 8 visual baselines); starter sync is 142 files (52 single, 28 UI, 45 cards); smoke stays 190/190 with existing checks extended.

- **Select placeholder + native date/file guidance (b01).** `Select` gains a `placeholder` prop rendering one leading empty-value option (required stays invalid until a real choice; optional stays clearable; never a second manual empty option). The form template and lab migrate to it with identical visible copy. `docs/forms.md` gains a native date/time/file section (`Input` types `date`/`time`/`datetime-local`/`file` with label/help/`autocomplete`/`accept`/`required`, multipart + server-side validation; no custom upload widget), and the playbook chooser/Form rules point at the prop.
- **Showcase discoverability (vxm).** The lab header reads `Trio + Punch` (no false permanent current on Buttons) with a top-of-lab jump nav (`Lab sections`) and footer links to section recipes and templates. Homepage browse rows point at real lab anchors (`#lab-buttons`, `#lab-breadcrumbs`) and gain Section recipes (`/sections`) and Page templates (`/templates/marketing`) rows; the footer links sections and all five templates.
- **OG card version label removed (p5g).** The share-card eyebrow is now `PORTABLE DESIGN SYSTEM` with no `V1.2` stamp, so the card stays current across releases; `og-card.svg`/`og-card.png` regenerated (other brand assets byte-identical).
- **Progress transform, Checkbox checkmark, built-site check (design_system-tot).** `Progress` determinate fill now animates `transform: scaleX(...)` on the slow/ease-out pair (no width transition; reduced motion jumps straight to the value, the indeterminate segment still slides). The `Checkbox` checked mark is a `clip-path` shape in `accent-ink` (no border-right side-tab), so the detector is clean. New portable `scripts/check-site.mjs` (`npm run check:site`) scans built HTML for missing lang/title/description, h1/main/skip-link problems, duplicate ids, missing alt text or control names, and broken internal links; wired into CI, deploy, and `docs/definition-of-done.md`. Starter sync 140 files (52 single incl. `scripts/check-site.mjs`).
- Generated-site quality scorecard (design_system-0o6): new `docs/site-quality.md` (Nielsen heuristics /40, detector triage + deliberate Trio + Punch flags, recording template), benchmark rubric Section F (Impeccable evidence recorded separately), playbook/definition-of-done/README wiring; starter sync 139 files (51 single).

## v1.3.1 — 2026-12-19

PATCH release collecting the post-v1.3.0 fixes on `main`; no new components or layout/token contract changes beyond the Fontsource family-name token correction.

- **Font token fix.** `tokens/tokens.json` now uses the Fontsource variable family names `Bricolage Grotesque Variable` and `Inter Variable` so headings and body render in the bundled fonts instead of system fallbacks. Added browser assertions in `skip link/focus order`, tightened the smoke font check, rebuilt `dist/tokens.css`, synced the starter, and regenerated the 8 visual baselines.
- **CI + Pages follow-ups.** CI builds before running smoke (smoke inspects `build/design/index.html`); `deploy.yml` no longer attempts to create the Pages site with a workflow token, and README documents enabling Pages once in Settings → Pages → Source: GitHub Actions.

## v1.3.0 — 2026-12-18

First public release.

`v1.1` and `v1.2` were internal pre-public iterations; version
stamps became `1.3.0` when this release published the accumulated
work. That work includes:

- the semantic token system (cream paper, plum ink, one coral
  accent knob, fixed periwinkle and mint supports, status and data
  roles) with light and dark pairs verified at 80/80 AA;
- 27 UI primitives, 7 patterns, 10 section recipes, and 5 page
  templates (marketing, content, form, data-list, and 404), plus
  the homepage and the `/design` lab that demonstrates every
  component with variants, states, and do/don't notes; internal
  v1.1/v1.2 component counts have since grown to 28 UI primitives
  in v1.4.0;
- the quiet voice override (`data-voice="quiet"`) over the punch
  default, the bounded motion scale, and the skip-link and focus
  contracts every page inherits from `Base`;
- governance (`docs/governance.md`: SemVer, maturity and
  deprecation, local exceptions) and the definition-of-done gate
  sequence with the portable source audit;
- the zero-dependency Chrome/CDP browser suite at 15 interactions
  + 8 visual baselines (23/23 at that release; the current suite
  is 24/24 = 16 + 8 after the v1.4.0 Combobox test joined). The
  harness (`scripts/browser-test.mjs`) drives system Chrome or
  Chromium over the Chrome DevTools Protocol with no Playwright
  or Puppeteer dependency, runs each test in an isolated browser
  context, and byte-compares visual snapshots named
  `<name>-<platform>-chrome<major>.png` under
  `tests/browser/snapshots/`; see `docs/browser-tests.md`;
- GitHub Pages deployment via `.github/workflows/deploy.yml`:
  the workflow builds with `DS_SITE=https://octini.github.io` /
  `DS_BASE=/trio-and-punch` and deploys `build/` to
  `https://octini.github.io/trio-and-punch/`; `astro.config.mjs`
  gains the deploy-base rewrite hook (root-relative links/assets
  + manifest, no effect when the env vars are unset). See README
  "GitHub Pages deployment" for the one-time Pages setting.

The detailed v1.3.0 entry — browser-harness contract, per-wave
component records, and the full verification history for that
release — moved to `docs/history/changelog-archive.md`; this
summary is the current-changelog pointer.

## Earlier releases

- `v1.2.0` (2026-12-17), `v1.1.0` (2026-09-10), and `v1.0.0` (2026-09-09) are archived with their detailed entries in `docs/history/changelog-archive.md`.
