---
# Generated from src/tokens.css and src/fonts.css by
# `npm run design:generate -w packages/brand`. Do not edit; the prose below is hand-written.
version: alpha
name: otto-nation
description: "Warm cream canvas, Mexican palette names, Greca fret. Unprefixed YAML colours are the light ramp; dark-* keys are the dark ramp."
colors:
  primary: "#d81e5b"
  canvas: "#f7f2e9"
  surface: "#fbf6ea"
  ink: "#1a1712"
  ink-muted: "#5c5447"
  hairline: "#e4dac6"
  amarillo: "#e5ba41"
  rosa: "#d81e5b"
  barro: "#c4552f"
  anil: "#2b4ba8"
  done: "#486a2f"
  warn: "#866118"
  on-amarillo: "#1a1712"
  on-rosa: "#fbf6ea"
  outline: "#8f8575"
  done-soft: "#e6ede7"
  warn-soft: "#f3e9d6"
  danger: "#a8361f"
  danger-soft: "#f5e3dc"
  info: "#1d6a75"
  info-soft: "#e0ecee"
  hover: "#f1ebdf"
  selected: "#eee6d6"
  magenta: "#b8184d"
  block: "#1a1712"
  block-ink: "#e8e3d8"
  block-ink-muted: "#8a8073"
  block-hairline: "#3d3420"
  dark-primary: "#e5ba41"
  dark-canvas: "#0f0e13"
  dark-surface: "#1f1c14"
  dark-ink: "#e8e3d8"
  dark-ink-muted: "#978d7f"
  dark-hairline: "#3d3420"
  dark-amarillo: "#e5ba41"
  dark-rosa: "#d81e5b"
  dark-barro: "#c4552f"
  dark-anil: "#7f9cf0"
  dark-done: "#93be74"
  dark-warn: "#d6aa51"
  dark-on-amarillo: "#1a1712"
  dark-on-rosa: "#fbf6ea"
  dark-outline: "#706756"
  dark-done-soft: "#1e2719"
  dark-warn-soft: "#2a2314"
  dark-danger: "#f0907a"
  dark-danger-soft: "#2e1d17"
  dark-info: "#6cc0cb"
  dark-info-soft: "#152427"
  dark-hover: "#28241b"
  dark-selected: "#2b271d"
  dark-magenta: "#f0709a"
  dark-block: "#393328"
  dark-block-ink: "#e8e3d8"
  dark-block-ink-muted: "#a89e8f"
  dark-block-hairline: "#544c3c"
typography:
  display:
    fontFamily: League Spartan
    letterSpacing: "-0.01em"
  heading:
    fontFamily: League Spartan
    letterSpacing: "-0.02em"
  mono:
    fontFamily: League Mono
  eyebrow:
    fontFamily: League Mono
    letterSpacing: 0.15em
  meta:
    fontFamily: League Spartan
    fontSize: 11px
    fontWeight: 400
    lineHeight: 16px
  section:
    fontFamily: League Spartan
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
  label:
    fontFamily: League Spartan
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
  body:
    fontFamily: League Spartan
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
  title:
    fontFamily: League Spartan
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
  code:
    fontFamily: League Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
rounded:
  sm: 4px
  md: 6px
  lg: 8px
spacing:
  1: 4px
  2: 8px
  3: 12px
  4: 16px
  5: 20px
  6: 24px
  control-height: 28px
  control-height-dense: 24px
  row-height: 32px
  row-height-dense: 28px
  control-padding: 10px
  card-padding: 12px
  column-min: 260px
  meter-width: 96px
  meter-height: 6px
  meter-gap: 2px
---

# otto-nation

## Overview

otto-nation is **ONE TOOLCHAIN**: three properties that assume each other — a
workbench that manages your machine, a stack that manages your services, and a
tap that installs both.

The page is a warm cream canvas, not white. Palette names are Mexican Spanish
(amarillo, rosa, barro, anil). The Greca fret is the mark.

`{colors.x}` in this file is `var(--ow-x)` in CSS. `{colors.primary}` equals
`{colors.rosa}` and `--color-fd-primary`. Dark mode swaps that mapping to
`{colors.amarillo}` (`{colors.dark-primary}`). `{colors.dark-x}` is every
light token's `.dark` value; a missing key never means inherit.

## Colors

YAML holds both ramps: `{colors.x}` from `:root`, `{colors.dark-x}` from the
`.dark` cascade. Roles below; values live in the tokens.

Text is two tiers: `{colors.ink}` and `{colors.ink-muted}`. `{colors.outline}`
is never text. A dim or faint slot maps to ink-muted.

Hover is `{colors.hover}` (never a border colour). Pressed and selected fill
is `{colors.selected}`; fill is never the only selected cue. CI pass is
`{colors.done}`, fail is `{colors.danger}`, running/queued is `{colors.info}`,
stale is `{colors.warn}`.

| Token | Role |
| --- | --- |
| canvas | Page background |
| surface | fumadocs cards and popovers (`--color-fd-card`); CardGrid cards have no fill |
| ink | Body copy, solid button fill |
| ink-muted | Secondary copy, eyebrows, nav links |
| hairline | Dividers, card edges, outline-button border |
| outline | Control boundary (inputs); non-text 3:1. Never text |
| amarillo | Rules, borders, prompts, SVG line-work. Never text on light |
| rosa | UI and large text only; primary on light |
| barro | Greca stroke on light |
| anil | Links; fill that carries canvas text |
| done / warn | Success / warning, text-safe. CI pass / stale |
| danger / info | Error/fail / working/running, text-safe |
| magenta | Text-safe magenta, ANSI 5/13 only |
| done-soft / warn-soft | Tinted panels behind those states |
| danger-soft / info-soft | Tinted panels behind danger and info |
| hover | Hover fill; never a border colour |
| selected | Selected/pressed fill; never the only selected cue |
| on-amarillo / on-rosa | Text on those fills; invariant across themes |
| block* | Install block and footer; dark band in both themes |

Documented contrast claims from `tokens.css`:

<!-- generated:contrast-rules -->
| Token | Ratio | On | Theme |
| --- | --- | --- | --- |
| amarillo | 1.65:1 | canvas | light |
| rosa | 4.42:1 | canvas | light |
| done | 5.57:1 | canvas | light |
| warn | 5.04:1 | canvas | light |
| danger | 5.86:1 | canvas | light |
| danger | 6.06:1 | surface | light |
| canvas | 5.86:1 | danger | light |
| info | 5.59:1 | canvas | light |
| info | 5.78:1 | surface | light |
| magenta | 5.75:1 | canvas | light |
| magenta | 5.94:1 | surface | light |
| anil | 7.04:1 | canvas | light |
| ink-muted | 6.92:1 | surface | light |
| on-amarillo | 9.73:1 | amarillo | light |
| on-rosa | 4.57:1 | rosa | light |
| outline | 3.26:1 | canvas | light |
| outline | 3.37:1 | surface | light |
| ink-muted | 6.27:1 | done-soft | light |
| done | 5.22:1 | done-soft | light |
| ink-muted | 6.20:1 | warn-soft | light |
| warn | 4.67:1 | warn-soft | light |
| danger | 5.26:1 | danger-soft | light |
| info | 5.16:1 | info-soft | light |
| warn | 4.53:1 | selected | light |
| block-ink | 13.96:1 | block | light |
| block-ink-muted | 4.61:1 | block | light |
| amarillo | 9.73:1 | block | light |
| anil | 6.41:1 | surface | dark |
| ink-muted | 5.21:1 | surface | dark |
| outline | 3.44:1 | canvas | dark |
| outline | 3.05:1 | surface | dark |
| ink-muted | 4.73:1 | done-soft | dark |
| done | 7.25:1 | done-soft | dark |
| ink-muted | 4.77:1 | warn-soft | dark |
| warn | 7.21:1 | warn-soft | dark |
| danger | 6.88:1 | danger-soft | dark |
| info | 7.64:1 | info-soft | dark |
| ink-muted | 4.74:1 | hover | dark |
| ink-muted | 4.56:1 | selected | dark |
| block | 1.54:1 | canvas | dark |
| block-ink | 9.78:1 | block | dark |
| block-ink-muted | 4.74:1 | block | dark |
| block-hairline | 1.48:1 | block | dark |
| done | 9.02:1 | canvas | dark |
| warn | 8.90:1 | canvas | dark |
| danger | 8.22:1 | canvas | dark |
| danger | 7.27:1 | surface | dark |
| canvas | 8.22:1 | danger | dark |
| canvas | 7.25:1 | anil | dark |
| info | 9.19:1 | canvas | dark |
| info | 8.13:1 | surface | dark |
| magenta | 6.86:1 | canvas | dark |
| magenta | 6.07:1 | surface | dark |
<!-- /generated:contrast-rules -->

## Typography

Two faces, both variable, plus Otto Fallback for glyphs League does not draw.

| Role | Face | Where |
| --- | --- | --- |
| Display / body | League Spartan (`--font-display`) | UI and body. Tracking is `{typography.display}` |
| Headings | League Spartan | `h1`–`h4` tracking is `{typography.heading}` |
| Hero headline | League Spartan | `text-5xl font-extrabold leading-[0.94] tracking-[-0.022em]` |
| Eyebrow / labels | League Mono (`--font-mono`) | `font-mono text-[10px]` plus `{typography.eyebrow}` |
| Code / meta | League Mono | `font-mono text-xs`; install prompt `text-[9px]` |

Pages use those Tailwind classes. App UI uses the roles below and nothing else.
CSS consumers write `font: var(--ow-font-body)`. Weights are 400/500/600. App
roles inherit `{typography.display}` tracking and emit no `letterSpacing` key.

| Role | Token | Use |
| --- | --- | --- |
| meta | `{typography.meta}` | Counts, timestamps, glyph captions |
| section | `{typography.section}` | Section labels |
| label | `{typography.label}` | Buttons, segmented, tags |
| body | `{typography.body}` | Rows, default app text |
| title | `{typography.title}` | Card/pane titles |
| code | `{typography.code}` | Branches, SHAs, paths |

## Layout

`{spacing.1}`–`{spacing.6}` are `--ow-space-1`…`--ow-space-6`. Chrome uses
`px-6`. Cards `p-4`. Hero `pt-11 pb-9` with content `sm:max-w-[62%]`.

App UI uses these lengths, owned by `tokens.css` (`{spacing.control-height}` is
`var(--ow-control-height)`):

| Token | Size | Use |
| --- | --- | --- |
| control-height | `{spacing.control-height}` | Buttons, inputs, segmented |
| control-height-dense | `{spacing.control-height-dense}` | Dense controls (WCAG 2.5.8 24px) |
| row-height | `{spacing.row-height}` | List rows |
| row-height-dense | `{spacing.row-height-dense}` | Dense list rows |
| control-padding | `{spacing.control-padding}` | Control inline padding |
| card-padding | `{spacing.card-padding}` | App cards |
| column-min | `{spacing.column-min}` | Board column min width |
| meter-width | `{spacing.meter-width}` | Meter track width |
| meter-height | `{spacing.meter-height}` | Meter track height |
| meter-gap | `{spacing.meter-gap}` | Discrete meter segment gap |

Every click target is at least `{spacing.control-height-dense}` in both dimensions; a glyph-only control is an `icon-button`, never a text button narrower than that. Related actions sit `{spacing.2}` apart; separate groups by `{spacing.4}` or a spacer.

Pane tokens are the minimum container width of the pane they name. A YAML
`breakpoints` key warns, and `var()` is not allowed in `@container`
conditions, so they are for non-web consumers and documentation.

| Pane | Width | Treatment |
| --- | --- | --- |
| rail | below `--ow-pane-compact` | Icons and glyphs only |
| compact | `--ow-pane-compact` up to `--ow-pane-board` | Single column, dense heights |
| board | from `--ow-pane-board` | Columns `minmax(var(--ow-column-min), 1fr)` |
| wide | from `--ow-pane-wide` | Board plus a detail pane |

<!-- generated:lengths -->
| Token | Value | Use |
| --- | --- | --- |
| --ow-focus-width | 2px | Focus outline width |
| --ow-focus-offset | 2px | Focus outline offset |
| --ow-rule-selected | 2px | Selected list-row left rule |
| --ow-rule-accent | 3px | Card-accent left rule |
| --ow-pane-compact | 160px | Minimum width of the compact pane |
| --ow-pane-board | 560px | Minimum width of the board pane |
| --ow-pane-wide | 1100px | Minimum width of the wide pane |
| --ow-scrim | color-mix(in srgb, var(--ow-block) 50%, transparent) | Modal overlay (light) |
| --ow-scrim | color-mix(in srgb, var(--ow-canvas) 70%, transparent) | Modal overlay (dark) |
<!-- /generated:lengths -->

CardGrid: 2 columns at `gap-4`; 3 columns at `gap-6` because linked cards add a
`-m-4` hit area.

## Elevation & Depth

Flat. No shadows. Hierarchy is three edges:

| Treatment | Token | Use |
| --- | --- | --- |
| Hairline | `{colors.hairline}` | Containers that carry their own text label: cards, tags, the segmented track, text buttons, list dividers, popovers over content, nav, the top edge of an action-bar |
| Outline | `{colors.outline}` | Controls you find by their edge: inputs, checkboxes, icon-only buttons, and a window/popover that floats over canvas |
| Block band | `{colors.block}` | Footer and install; stays dark in both themes |

Borders do not change on hover. Focus uses `--ow-focus-width` `{colors.anil}`
outline, offset `--ow-focus-offset`, in both themes; it does not swap the
border.

Overlays stay flat. Depth is an edge, never a darker fill.

| Layer | Treatment |
| --- | --- |
| Popover / menu | `{colors.surface}` fill, `{colors.outline}` edge, `{rounded.lg}`. Surface vs canvas is 1.03 light / 1.13 dark, so the edge does the separating. |
| Window | Same as a popover. |
| Dialog | Window treatment plus `var(--ow-scrim)`; modal only via `ref.current.showModal()`. |
| Toast | Same as a popover; no shadow. |
| Scrim | Modal only: `var(--ow-scrim)`. |

## Shapes

Controls (buttons, segmented, inputs): `rounded-md` → `{rounded.md}` (6px).
Cards, popovers, and windows: `rounded-lg` → `{rounded.lg}` (8px). Tags:
`rounded-sm` → `{rounded.sm}` (4px). No `full`. Checkbox box: `{rounded.sm}`.
At 16px, `{rounded.md}` reads as a circle.

Do not use pills. Default status is coloured text plus a glyph. A label
that needs a container is a `tag`: hairline border, `{rounded.sm}`,
`{typography.label}`, `{colors.ink-muted}` text, no fill. Otherwise show
nothing.

## Components

Pairs below match the `.tsx` exports. Borders, hover fills, selected indicators,
and hit-area are prose — `borderColor` is not a component key. App entries use
refs to the colour, type, and length tokens. React consumers: `Button` (`size="app"`
for app controls; `sm`/`xs` for page CTAs; `variant="danger"` for destructive confirm), the deprecated `ActionButton` alias,
`SegmentedControl`, `Tag`, `SectionLabel`, `Crumbs`, `ListRow`, `AppCard` (including its popover variant), `Input`,
`Textarea`, `Select`, `Field`, `Checkbox`, `IconButton`, `Dialog`, `Toast`, `Table`, `StatusGlyph`, and `StateMessage` implement these entries.

```yaml
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.md}"
    height: "{spacing.control-height}"
    typography: "{typography.label}"
  button-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "{spacing.control-height}"
    typography: "{typography.label}"
  button-outline-hover:
    backgroundColor: "{colors.hover}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "{spacing.control-height}"
    typography: "{typography.label}"
  button-outline-pressed:
    backgroundColor: "{colors.selected}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "{spacing.control-height}"
    typography: "{typography.label}"
  button-danger:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.md}"
    height: "{spacing.control-height}"
    typography: "{typography.label}"
  icon-button:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    size: "{spacing.control-height}"
  icon-button-hover:
    backgroundColor: "{colors.hover}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    size: "{spacing.control-height}"
  icon-button-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.md}"
    size: "{spacing.control-height}"
  icon-button-danger:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.danger}"
    rounded: "{rounded.md}"
    size: "{spacing.control-height}"
  button-on-dark:
    backgroundColor: "{colors.block-ink}"
    textColor: "{colors.block}"
    rounded: "{rounded.md}"
  card:
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  card-accent:
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  card-linked:
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  card-linked-hover:
    backgroundColor: "{colors.hover}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  eyebrow:
    textColor: "{colors.ink-muted}"
    typography: "{typography.eyebrow}"
  hero:
    textColor: "{colors.ink}"
  nav:
    textColor: "{colors.ink}"
  install-block:
    backgroundColor: "{colors.block}"
    textColor: "{colors.block-ink}"
    rounded: "{rounded.lg}"
  footer:
    backgroundColor: "{colors.block}"
    textColor: "{colors.block-ink}"
  tag:
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.sm}"
    typography: "{typography.label}"
  app-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-padding}"
  list-row:
    textColor: "{colors.ink}"
    height: "{spacing.row-height}"
    typography: "{typography.body}"
  list-row-hover:
    backgroundColor: "{colors.hover}"
    textColor: "{colors.ink}"
    height: "{spacing.row-height}"
    typography: "{typography.body}"
  list-row-selected:
    backgroundColor: "{colors.selected}"
    textColor: "{colors.ink}"
    height: "{spacing.row-height}"
    typography: "{typography.body}"
  section-label:
    textColor: "{colors.ink-muted}"
    typography: "{typography.section}"
  segmented:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.md}"
    height: "{spacing.control-height}"
    typography: "{typography.label}"
  segmented-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.md}"
    height: "{spacing.control-height}"
    typography: "{typography.label}"
  segmented-on-dark:
    backgroundColor: "{colors.block}"
    textColor: "{colors.block-ink-muted}"
    rounded: "{rounded.md}"
    height: "{spacing.control-height}"
    typography: "{typography.label}"
  segmented-on-dark-selected:
    backgroundColor: "{colors.block-ink}"
    textColor: "{colors.block}"
    rounded: "{rounded.md}"
    height: "{spacing.control-height}"
    typography: "{typography.label}"
  popover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-padding}"
  input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "{spacing.control-height}"
    typography: "{typography.body}"
  textarea:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "{spacing.control-padding}"
    typography: "{typography.body}"
  select:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "{spacing.control-height}"
    typography: "{typography.body}"
  field-label:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  field-hint:
    textColor: "{colors.ink-muted}"
    typography: "{typography.meta}"
  field-error:
    textColor: "{colors.danger}"
    typography: "{typography.meta}"
  checkbox:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    size: "{spacing.4}"
    typography: "{typography.label}"
  checkbox-checked:
    backgroundColor: "{colors.anil}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.sm}"
    size: "{spacing.4}"
  dialog:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-padding}"
  toast:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-padding}"
  table:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  table-header:
    textColor: "{colors.ink-muted}"
    typography: "{typography.section}"
  table-section:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.section}"
  table-row-hover:
    backgroundColor: "{colors.hover}"
    textColor: "{colors.ink}"
  run-output:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-padding}"
  key-value:
    textColor: "{colors.ink}"
    typography: "{typography.meta}"
  key-value-key:
    textColor: "{colors.ink-muted}"
    typography: "{typography.section}"
  meter:
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: "{spacing.meter-height}"
    typography: "{typography.code}"
  crumbs-back:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.md}"
    size: "{spacing.control-height}"
    typography: "{typography.label}"
  crumbs-back-hover:
    backgroundColor: "{colors.hover}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.md}"
    size: "{spacing.control-height}"
    typography: "{typography.label}"
  crumbs-ancestor:
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
  crumbs-here:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  crumbs-sep:
    textColor: "{colors.ink-muted}"
    typography: "{typography.meta}"
  action-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    padding: "{spacing.3}"
```

- **button-solid** — default CTA. `{typography.label}`, `{spacing.control-height}`.
  Page size (`sm`/`xs`): `font-semibold`, `text-sm`/`text-xs`, `--ow-space-4` / `--ow-space-2` padding; same variants.
- **button-outline** — hairline border; hover `{colors.hover}` fill; rest border stays.
- **button-danger** — destructive confirm only. Canvas text on the danger fill. No hover or pressed fill, like solid. `onDark` has no effect.
- **button hierarchy** — one `button-solid` per view, for the action the view exists for; a view of peer actions has none. Secondary actions are `button-outline`. Siblings in one group share a variant unless one is the group's primary or confirm. Order: primary or confirm, then secondary, then the back-out.
- **confirm** — a destructive action confirms inline, in place of its trigger: the consequence in `{typography.meta}` `{colors.ink-muted}`, then `button-danger` "Confirm <verb>", then `button-outline` "Keep". A confirm that publishes rather than destroys uses `button-solid` and a `button-outline` "Cancel". An action that ends running work always confirms.
- **menu-button** — `button-outline` that opens a popover: label, `•` in `{colors.ink}` when its filter is active, then `▾` in `{colors.ink-muted}`, `aria-hidden`. The value it sets is shown beside it as text, never in the label.
- **back** — navigation to the parent view: `button-outline` "← <parent>", first in the header, followed at `{spacing.1}` by the view title. Use when the header only needs the parent. Do not combine with crumbs.
- **crumbs** — pane trail: a leading ‹ (`aria-label` Back, same hop as **back**, square `{spacing.control-height}`) then ancestor links in `{typography.label}` `{colors.ink-muted}` separated by › in `{typography.meta}`, then the current title in `{typography.title}` `{colors.ink}`. A segment with a destination is an ancestor; the last without one is here (`aria-current="page"`). ‹ activates the parent (the last ancestor). Hover on ‹ and ancestors is `{colors.hover}` fill, no border. Use when the header needs the path. Do not combine with **back**.
- **action-bar** — pinned footer of an app pane whose primary would scroll away: `{colors.canvas}`, hairline top edge, `{spacing.4}` inline and `{spacing.3}` block padding. Primary first, then secondary, then one `{typography.meta}` text slot for the disabled reason, progress, or a selection count. An error from the last attempt sits above the row as field-error. Not the block band; that is the page footer.
- **icon-button** — square at control height; outline edge; required `label`; hover, pressed and toggle-selected as above. The dark edge-on-hover reading is 2.77:1 against the hover fill; the edge still reads 3.44:1 against the canvas outside it, which locates the control.
- **button-on-dark** — solid on the block band (`onDark`). SegmentedControl takes the same `onDark` there.
- **card** — no fill (sits on canvas), hairline border, `p-4`. Title `text-sm font-bold tracking-tight`; body `text-xs` ink-muted.
- **card-accent** — card plus a `--ow-rule-accent` left rule; colour is the caller's (`accent` prop).
- **card-linked** — no border; hover `{colors.hover}` fill; focus ring only; `-m-4` hit area.
- **eyebrow** — page only: mono, 10px, ink-muted.
- **section-label** — app section: `{typography.section}`, sentence case, ink-muted.
- **hero** — Rings mark, then eyebrow, headline, lede, actions.
- **nav** — hairline bottom border; Greca + product wordmark; mono links.
- **install-block** — block fill; amarillo `$ ` prefix on each command.
- **footer** — block fill; Greca onDark; property links.
- **tag** — hairline, `{rounded.sm}`, `{typography.label}`, ink-muted, no fill, 4px (`px-1`) inline padding.
- **app-card** — surface fill, hairline, `{rounded.lg}`, `{spacing.card-padding}`.
- **list-row** — `{typography.body}`, `{spacing.row-height}`. Hover `{colors.hover}`. Selected: `{colors.selected}` plus a `--ow-rule-selected` left rule in `{colors.primary}` (dark: amarillo) and ink text.
- **segmented** — hairline track, `{rounded.md}`, `{typography.label}`. Unselected ink-muted; selected is ink fill with canvas text. Takes `onDark` on the block band: transparent track (the YAML lists `{colors.block}`, the band it shows), block-hairline, unselected `{colors.block-ink-muted}` with no hover fill; selected is `{colors.block-ink}` fill with `{colors.block}` text.
- **popover** — surface fill, outline edge, `{rounded.lg}`, `{spacing.card-padding}`.
- **input** — outline border, `{rounded.md}`, `{typography.body}`, `{spacing.control-height}`.
- **textarea**, **select** — Input chrome; select's chevron is ink-muted and `aria-hidden`.
- **field** — label role above, meta-role hint or danger error below; `id` wires `htmlFor` and `aria-describedby`.
- **checkbox** — outline edge, `{rounded.sm}`; checked is an anil fill with a canvas check.
- **dialog** — window treatment plus scrim; open with `ref.current.showModal()`; actions in `form method="dialog"`. The `open` attribute alone is non-modal with no scrim.
- **toast** — popover treatment, glyph plus text, no timer, consumer positions it. Keep it mounted and swap children; `status="fail"` is `role="alert"`.
- **table** — body role, section-role header with a 1px ink rule, hover fill, `section` and `total` rows.
- **run-output** — surface card or inset: `{colors.surface}` fill, hairline, `{rounded.lg}`, `{spacing.card-padding}`.
  Header: Status table glyph and title, elapsed in `{colors.ink-muted}` `{typography.meta}`, exit code on fail, secondary actions as `button-outline`.
  One-line summary of the last meaningful output line. Raw tail collapsed behind a `button-outline` "Show output" toggle, `{typography.code}`.
  Static glyphs only; no spinner (see States: loading). Sentence case. When the run ends, the panel may swap to the resulting record.
- **key-value** — compact two-column facts about one thing (Directory, Kind, Process, Waited, Ran). A `table` is rows of many things. Read-only, not interactive. No borders or fills between rows; it sits inside a card or inset, and may sit inside `run-output` beneath the header.
  Keys: `{typography.section}` sentence case in `{colors.ink-muted}`. Values: `{typography.meta}` in `{colors.ink}`; paths and ids in `{typography.code}`, truncated. Row gap `{spacing.1}`. Omit a missing value; never "n/a". Durations are relative ("waited 3m", "ran 12s").
- **meter** — a capacity reading (how much of a fixed limit is in use), not progress. Lay it out
  as the label (`{typography.label}`, ink-muted), then the track, then the value as `n/limit`
  (`{typography.code}`, ink), on one line; wrap the pair onto a second line rather than shrink
  the track. The track is `--ow-meter-width` (96px) wide and `--ow-meter-height` (6px) tall,
  `{rounded.sm}`. When the limit is 8 or less the track is discrete: one segment per unit, equal
  widths, `--ow-meter-gap` (2px) apart, each segment filled completely or not at all; used
  units are `{colors.info}`, unused units `{colors.hairline}`. Above 8 the track is continuous:
  a `{colors.hairline}` track with an `{colors.info}` fill to `n/limit`, clamped at full.
  Never draw a meter from block or shade glyphs (U+2580–U+259F); they render as texture, not
  as a bar. Never put text inside the track. The value text is always shown, so the meter is
  never read by colour alone. Expose `role="meter"` with `aria-valuenow`, `aria-valuemin`,
  `aria-valuemax` and an `aria-label` naming the label ("heavy slots"). No animation; the fill
  changes in place on refresh.

| State | Treatment |
| --- | --- |
| hover | `{colors.hover}` fill. Rest border stays. Hover fill is never a border colour. |
| pressed | outline: `{colors.selected}` fill; solid and on-dark keep their fill. |
| selected | Never fill alone. Rows: selected fill plus a `--ow-rule-selected` `{colors.primary}` left rule (dark: amarillo) and ink text. Segmented: ink fill, canvas text. |
| focus | `--ow-focus-width` `{colors.anil}` outline, offset `--ow-focus-offset`, both themes. Does not swap the border. |
| disabled | `{colors.ink-muted}` text, no fill change, no hover. A solid button keeps its ink fill at 50% opacity instead, since ink-muted on ink does not read. A disabled control always says why: the reason is its tooltip (`title`), and for a view's primary also the action-bar text slot. Never a line of its own above or below the control. A control with nothing to act on is disabled, not left live. |
| invalid | `{colors.danger}` edge via `aria-invalid` on Input/Textarea/Select/Checkbox; message in field-error. Not a hover change. |

meter — no hover, no focus, not a control.

## Do's and Don'ts

- Do put body copy in `{colors.ink}` or `{colors.ink-muted}` on `{colors.canvas}` / `{colors.surface}`.
- Do put text on amarillo/rosa fills in `{colors.on-amarillo}` / `{colors.on-rosa}`.
- Do put text on a danger fill in `{colors.canvas}`; it inverts with the theme and holds both ramps.
- Do keep the block band dark in both themes.
- Don't use amarillo as text on the light canvas.
- Don't use rosa for inline prose; UI and large text only.
- Don't build a destructive button from rosa; use `button-danger`.
- Don't use a borderless clickable for an action: use button-outline (or button-solid for the primary, icon-button for icon-only).
- Don't add a shadow to a dialog or toast; the outline edge separates it.
- Don't use `{colors.outline}` as text; dim and faint map to `{colors.ink-muted}`.
- Don't use `{colors.hover}` as a border colour.
- Don't change a border colour on hover; focus is the anil ring.
- Don't show selected by fill alone; rows take the primary left rule, segmented takes ink fill with canvas text.
- Don't use pills or `rounded-full`. Status is coloured text plus a glyph; a contained label is a `tag`.
- Don't draw a meter from block or shade glyphs (U+2580–U+259F); they render as texture, not as a bar.
- Don't put counts, totals or progress in a button or link label; the label is the action and nothing else. e.g. "Start", not "Start 2 runs"; "Batch", not "Batch · running 3 of 5". Put that state beside the control as text, and leave out a line that restates what the form already shows.
- Don't use `{colors.magenta}` outside the terminal map; it is ANSI 5/13 only.
- Do use `{typography.section}` in sentence case and `{colors.ink-muted}` for app section labels; the page eyebrow stays for pages.
- Do use `{rounded.sm}` for tags, `{rounded.md}` for controls, `{rounded.lg}` for cards and popovers. No `full`.
- Don't copy hexes from this file into CSS. `tokens.css` owns every value.
- Don't silence `otto-brand-check` without a reason: `otto-brand-ignore: <rule> — <reason>`.
- Don't hand-copy a length; use the token.
- Don't hand-edit the front matter or `<!-- generated:* -->` regions; run `npm run design:generate -w packages/brand`.
- Don't put **back** and **crumbs** in the same header; pick one.
- Don't put more than one `button-solid` in a view.
- Don't build a destructive confirm from `button-outline` or `button-solid`; use `button-danger`, with a `button-outline` "Keep" beside it.
- Don't give sibling actions in one group different variants unless one is the group's primary.
- Don't put a disabled control's reason on its own line; it is the tooltip, and the action-bar text for a primary.
- Don't flip a text button's label to show a toggle; use `icon-button` toggle-selected or `segmented`.

## Marks

| Mark | Use |
| --- | --- |
| Greca | Wordmark. barro+rosa on light; amarillo+rosa on dark (`onDark`). |
| GrecaDivider | Hairline fret rule. Inline SVG so the stroke follows `{colors.hairline}`. |
| Rings | Hero decoration. Concentric amarillo, then rosa, then anil. Stroke is 2.4 CSS px, non-scaling. |

`src/marks/icon.svg` paints canvas, barro, and rosa as literal hexes: it is
loaded as a favicon and as an `<img>`, an isolated document that cannot resolve
`var(--ow-*)`. Greca is the same mark inline and uses tokens. Edit both together.

## States

Empty, loading, stale, and error copy is sentence case. Each status glyph is
always paired with a text or aria label.

| State | Treatment |
| --- | --- |
| empty | `{colors.ink-muted}` `{typography.body}`, sentence case, centred, no illustration. e.g. "No pull requests", "Not in a repository". |
| loading | "Loading…" (U+2026) in `{colors.ink-muted}`. No spinner unless it runs >1s. |
| stale | `{colors.warn}` "stale" plus relative time. |
| error | `{colors.danger}` one-line reason plus a `button-outline` "Retry". |

| Status | Glyph | Colour |
| --- | --- | --- |
| pass | ✓ U+2713 | `{colors.done}` |
| fail | × U+00D7 | `{colors.danger}` |
| running | … U+2026 | `{colors.info}` |
| warn | ! | `{colors.warn}` |
| none | · U+00B7 | `{colors.ink-muted}` |

## Terminal

The 16 ANSI colours plus foreground, background, cursor, and selection.
Values are refs only; hexes live in `tokens.css`. Brights reuse the normal
slot except dark bright-yellow, which is amarillo. Resolved hexes ship as
`terminal/otto-light.json` and `terminal/otto-dark.json` (generated; do not
edit).

Text slots (foreground, 1–6, 8–14) are ≥4.5:1 on that scheme's background.
Slots 0, 7, and 15 in light and slot 0 in dark are background-class and exempt.

```yaml
terminal:
  light:
    background: "{colors.canvas}"
    foreground: "{colors.ink}"
    cursor: "{colors.rosa}"
    selection: "{colors.selected}"
    0: "{colors.ink}"
    1: "{colors.danger}"
    2: "{colors.done}"
    3: "{colors.warn}"
    4: "{colors.anil}"
    5: "{colors.magenta}"
    6: "{colors.info}"
    7: "{colors.hairline}"
    8: "{colors.ink-muted}"
    9: "{colors.danger}"
    10: "{colors.done}"
    11: "{colors.warn}"
    12: "{colors.anil}"
    13: "{colors.magenta}"
    14: "{colors.info}"
    15: "{colors.surface}"
  dark:
    background: "{colors.dark-canvas}"
    foreground: "{colors.dark-ink}"
    cursor: "{colors.amarillo}"
    selection: "{colors.dark-selected}"
    0: "{colors.dark-hairline}"
    1: "{colors.dark-danger}"
    2: "{colors.dark-done}"
    3: "{colors.dark-warn}"
    4: "{colors.dark-anil}"
    5: "{colors.dark-magenta}"
    6: "{colors.dark-info}"
    7: "{colors.dark-ink-muted}"
    8: "{colors.dark-ink-muted}"
    9: "{colors.dark-danger}"
    10: "{colors.dark-done}"
    11: "{colors.amarillo}"
    12: "{colors.dark-anil}"
    13: "{colors.dark-magenta}"
    14: "{colors.dark-info}"
    15: "{colors.dark-ink}"
```

## Consuming

This file, the terminal theme files (`terminal/otto-light.json`,
`terminal/otto-dark.json`; generated; do not edit), and the app-UI React
primitives ship with `@otto-nation/brand` from 1.3.0. `tokens.json` and the
length tokens ship from 1.4.0. From 1.5.0, `otto-brand-check` flags
`literal-color`, `palette-color`, `pill-radius`, `hover-border`,
`outline-removed` and `token-redefined`, which map to the Don'ts above, as
warnings unless the consumer runs `--strict`. A package-root `@source` glob is
`source-too-broad` (warning; `--strict` is an error). Textarea, Select, Field,
Checkbox, IconButton, Dialog, Toast, Table and Button's `danger` variant ship
from 1.5.0.
Locate this file with
`node -p "require.resolve('@otto-nation/brand/DESIGN.md')"`. For setup, tokens,
and the no-build zip, see the package README.
