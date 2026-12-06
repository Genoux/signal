---
name: signal
description: A calm instrument panel. Grey chrome, one loud colour for "needs you", every fact visible before you act.
colors:
  graphite-ground: "#202123"
  graphite-raised: "#262729"
  graphite-sunken: "#1a1b1c"
  graphite-selected: "#2e2e30"
  hairline: "#303133"
  hairline-strong: "#424345"
  control-edge: "#77787a"
  ink: "#e9e9eb"
  ink-dim: "#abacae"
  ink-subtle: "#9b9c9e"
  ink-faint: "#727375"
  hand-violet: "#888ff7"
  needs-you-amber: "#fec04a"
  done-sage: "#86c2a2"
  failed-coral: "#f26b59"
  running-frost: "#cad0d7"
typography:
  display:
    fontFamily: "Instrument Sans, system-ui, -apple-system, Segoe UI, Cantarell, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "-0.1px"
  headline:
    fontFamily: "Instrument Sans, system-ui, -apple-system, Segoe UI, Cantarell, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.45
  title:
    fontFamily: "Instrument Sans, system-ui, -apple-system, Segoe UI, Cantarell, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.45
  body:
    fontFamily: "Instrument Sans, system-ui, -apple-system, Segoe UI, Cantarell, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.45
  body-small:
    fontFamily: "Instrument Sans, system-ui, -apple-system, Segoe UI, Cantarell, sans-serif"
    fontSize: "12.5px"
    fontWeight: 400
    lineHeight: 1.45
  terminal:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, DejaVu Sans Mono, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5385
  control:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, DejaVu Sans Mono, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.45
  meta:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, DejaVu Sans Mono, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.45
    fontFeature: "tnum"
  section:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, DejaVu Sans Mono, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0.06em"
  badge:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, DejaVu Sans Mono, monospace"
    fontSize: "10.5px"
    fontWeight: 500
    lineHeight: 1
    fontFeature: "tnum"
rounded:
  hair: "2px"
  sm: "3px"
  box: "4px"
  md: "5px"
  lg: "6px"
  dialog: "8px"
  window: "10px"
  full: "9999px"
spacing:
  "2": "2px"
  "4": "4px"
  "6": "6px"
  "8": "8px"
  "10": "10px"
  "12": "12px"
  "14": "14px"
  "16": "16px"
  "20": "20px"
  "24": "24px"
  "32": "32px"
  "48": "48px"
components:
  button:
    backgroundColor: "{colors.graphite-sunken}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    padding: "2px 8px 0 4px"
    height: "26px"
  button-primary:
    backgroundColor: "rgb(136 143 247 / 0.12)"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    height: "26px"
  button-primary-hover:
    backgroundColor: "rgb(136 143 247 / 0.2)"
  button-ghost:
    textColor: "{colors.ink-dim}"
    typography: "{typography.control}"
    rounded: "{rounded.md}"
    padding: "2px 8px 0"
    height: "24px"
  button-ghost-hover:
    backgroundColor: "rgb(233 233 235 / 0.06)"
    textColor: "{colors.ink}"
  tag:
    textColor: "{colors.ink-subtle}"
    typography: "{typography.meta}"
    rounded: "{rounded.sm}"
    padding: "1px 6px"
  badge-waiting:
    backgroundColor: "{colors.needs-you-amber}"
    textColor: "{colors.graphite-sunken}"
    typography: "{typography.badge}"
    rounded: "{rounded.hair}"
    padding: "0 2px"
    height: "12px"
  tab:
    textColor: "{colors.ink-subtle}"
    typography: "{typography.control}"
    height: "34px"
  attention-card:
    backgroundColor: "rgb(254 192 74 / 0.06)"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "10px 12px"
  list-row:
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "8px 10px"
  list-row-hover:
    backgroundColor: "rgb(233 233 235 / 0.04)"
  input:
    backgroundColor: "{colors.graphite-sunken}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 10px"
    height: "30px"
  card:
    backgroundColor: "{colors.graphite-sunken}"
    rounded: "{rounded.lg}"
    padding: "12px 14px"
  tooltip:
    backgroundColor: "{colors.graphite-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
  popover:
    backgroundColor: "{colors.graphite-raised}"
    rounded: "{rounded.lg}"
    padding: "8px"
---

# Design System: signal

## Overview

**Creative North Star: "The Quiet Instrument Panel"**

Signal is a bank of graphite gauges that stays dark until a lamp lights. The chrome is grey in one or two tonal steps, divided by hairlines; nothing on it glows, tints, pulses or lifts for attention. When something waits on the owner, one amber lamp lights wherever that thing is shown, and it is the loudest mark on the screen by a wide margin. Everything else (activity, success, failure) speaks a step quieter, and running is quietest of all.

The panel is dense and legible, built for a person who glances, not one who browses. Type is small (13px body) and precise; facts are set in mono with tabular figures so a changing number never shifts its neighbours. Every fact is visible before you act: a status is a glyph, a colour and a word together, never one alone. Depth is almost absent: bars, cards, rows and buttons sit flat on the panel, and only things that float above it (tooltip, toast, popover, dialog) cast a shadow.

The default theme is **Signal** (dark). **Fog** (light) is approved but no app uses it yet; notes on its values are in `docs/reference/gaps.md`. The frontmatter on this file records Signal. Tokens in `tokens/signal.tokens.json` are the source of truth; this file describes how to use them.

**Key Characteristics:**
- Graphite chrome, one or two tonal steps apart, divided by 1px hairlines.
- One loud colour, needs-you amber, reserved for things waiting on the owner.
- Violet is the owner's own hand: focus, selection, the primary action, dragging.
- Mono for machines, sans for prose; tabular figures for every number that updates.
- Flat by default; shadows only on floating overlays.
- Small radii (2px to 6px), small controls (24px to 30px).

## Colors

A graphite ramp with four status hues and one violet for the owner, all muted except amber.

### Primary
- **Hand Violet** (`sg-accent-fg`): the owner's hand. Keyboard focus rings, the primary button (as a 12% tint with a 60% edge, never a solid fill), the selected row's inset ring, text selection (30%), links, and anything being dragged. It never marks status.

### Secondary
- **Needs-You Amber** (`sg-status-wait-fg`): the only loud colour. The wait diamond, the attention card (6% fill, 40% edge), the count badge and the default callout edge. Only a session waiting on the owner may use it.

### Tertiary
- **Done Sage** (`sg-status-done-fg`): finished work and added diff lines. Muted so success never competes with amber.
- **Failed Coral** (`sg-status-err-fg`): failures, removed diff lines and the armed (destructive) button state.
- **Running Frost** (`sg-status-run-fg`): a blue-grey near-white. Activity is the faintest status on purpose.

### Neutral
- **Graphite Ground** (`sg-surface-base`): the page and the app background.
- **Graphite Raised** (`sg-surface-raised`, `sg-surface-overlay`): panels and floating overlays.
- **Graphite Sunken** (`sg-surface-sunken`): the side rail, buttons, inputs, cards, keycaps and open rows.
- **Graphite Selected** (`sg-surface-selected`): the selected row, under a violet inset ring.
- **Hairline** (`sg-border-subtle`): dividers between regions and the quiet tag edge.
- **Hairline Strong** (`sg-border-default`): button, tooltip and popover edges. It is 1.4 to 1.7:1, under the 3:1 control floor; buttons also read by their sunken fill and label.
- **Control Edge** (`sg-border-control`): the outline of any control identified only by its edge, such as an input (3.4 to 3.9:1).
- **Ink** (`sg-text-primary`): body text and titles.
- **Ink Dim** (`sg-text-secondary`): metadata, control labels and explanations.
- **Ink Subtle** (`sg-text-subtle`, `sg-status-idle-fg`): section heads, ages, paths, tags, tab labels and the idle status.
- **Ink Faint** (`sg-text-disabled`): disabled labels, the `$` before a command and ambient marks only. It is under 4.5:1 and never carries information.

### Named Rules

**The One Lamp Rule.** Amber means "waiting on you" and nothing else. No other state, highlight, warning or decoration may borrow it, and when something waits, amber appears everywhere that thing is shown.

**The Grey-Unless Rule.** An element is grey unless it is one of four statuses (run, wait, done, err) or the owner's hand (violet). If you cannot name which, it is grey.

**The Semantic Layer Rule.** Components read `sg-surface-*`, `sg-text-*`, `sg-border-*`, `sg-accent-*`, `sg-status-*` and friends. The raw `sg-base-*` palette is for canvas drawing and deriving values only. Text on a solid fill uses `sg-text-on-accent`, never literal white or black.

## Typography

**Display Font:** Instrument Sans (with system-ui, -apple-system, Segoe UI, Cantarell, sans-serif)
**Body Font:** Instrument Sans
**Label/Mono Font:** JetBrains Mono (with ui-monospace, SF Mono, Menlo, DejaVu Sans Mono, monospace)

**Character:** A plain, slightly warm grotesque for sentences a person reads, beside a technical mono for everything a machine produced or a hand operates. The pairing reads like a well-labelled instrument: prose explains, mono states.

Fonts are not bundled; each app loads them. Every role is a `font` shorthand (`font: var(--sg-type-body)`) or a class (`.sg-type-body`).

### Hierarchy
- **Display** (500, 20px, 1.4, −0.1px): rare; onboarding headlines only.
- **Headline** (500, 15px, 1.45): the largest type in an app view. Wraps balanced.
- **Title** (500, 14px, 1.45): card titles; item titles sit at 13.5px. Wraps balanced.
- **Body** (400, 13px, 1.45): rows, questions, toasts; the page default. `body-strong` is the same at 500.
- **Body Small** (400, 12.5px, 1.45): explanations, in Ink Dim.
- **Terminal** (mono 400, 13px, 1.5385): terminal output. `code` (12.5px) is a command shown for approval, wrapping anywhere.
- **Control** (mono 400, 12px, 1.45): buttons, tabs, segmented cells.
- **Status / Map Label** (mono 11.5px, 400 / 500): the status bar; labels drawn over content.
- **Meta** (mono 400, 11px, tabular): ages, agent lines, tags, keycaps.
- **Section** (mono 400, 11px, +0.06em, uppercase): list heads, always followed by a count (`needs you · 2`).
- **Badge** (mono 500, 10.5px, line-height 1, tabular): the amber count badge.

### Named Rules

**The Mono-For-Machines Rule.** Names, paths, numbers, commands, controls and labels are mono. Sentences a person reads are sans. Never set a path in sans or a paragraph in mono.

**The Tabular Rule.** Every number that updates (ages, counts, zoom, coordinates) uses tabular figures, via `meta`, `status`, `badge`, `.sg-num`, `output` or `time`.

**The Lowercase Label Rule.** Mono labels are lowercase (`open in editor`, `retry`); only section heads are uppercase, through the `section` role. Sans prose is sentence case.

## Layout

Dense, fixed-size app chrome rather than a fluid page grid. Spacing is a 4px base with two Overview steps (6 and 10px), from `sg-space-2` to `sg-space-48`: 4px inner padding, 6px between related items, 8px between siblings, 10 × 12px card padding and bar insets, 16px between list sections. Off-scale optical values (7, 9, 14px) are sums of tokens, such as `calc(var(--sg-space-6) + var(--sg-border-width-hairline))`; never add a step for them.

Chrome has fixed heights: title bar 40px, tab bar 34px, pane header 32px, status bar 24px, row 24px (table rows 32px), group head 40px. The rail is 340px (240 to 400px), the sidebar 248px (200 to 360px). Overlays have fixed widths: tooltip up to 280px, popover 240 to 320px, toast 360px, palette 640px, dialogs 400, 560 or 720px.

List rows are a three-column grid: a 14px glyph column, a flexible title, and an auto-width age, aligned on the baseline.

## Elevation & Depth

Flat by default. Depth comes from tonal layering: Graphite Sunken sits below Graphite Ground, which sits below Graphite Raised, one step apart, with hairlines between them. Bars, cards, rows and buttons never cast shadows. Only floating overlays do, stacked by `sg-z-*` (sticky 10, scrim 100, dialog 110, popover 200, toast 300, tooltip 400).

### Shadow Vocabulary
- **Tooltip** (`sg-shadow-tooltip`, 0 6px 18px black at 50%): a short label on `sg-surface-tooltip`, the lightest surface, with an arrow toward its control.
- **Toast** (`sg-shadow-toast`, 0 8px 24px black at 50%): confirmations.
- **Popover** (`sg-shadow-popover`, 0 10px 28px black at 55%): popovers and menus.
- **Dialog** (`sg-shadow-dialog`, same as popover in Signal): dialogs over a 45% black scrim.

### Named Rules

**The No-Lift Rule.** State is shown with rings and borders, never with lift. Hover is a 4% to 6% ink wash; selection is a tone step plus a violet ring. Nothing rises on hover.

## Shapes

Small, near-square corners and hairline edges. Every border is 1px; the 2px width is reserved for the focus ring, the keycap's bottom edge, the selected tab's underline and the selected attention card's ring. The input outline is 1.5px where a control is read only by its edge.

- **Hair** (2px): the count badge.
- **Small** (3px): tags, keycaps, map labels.
- **Medium** (5px): buttons, inputs, rows, tooltips, callouts.
- **Large** (6px): cards, attention cards, toasts, popovers.
- **Dialog** (8px) and **Window** (10px): dialogs and window corners only.
- **Full**: pills and the host connection dot.

The keycap is the one tactile shape: a sunken fill with a 2px bottom edge. Buttons echo it with a 2px top padding that seats the label low.

## Components

Plain CSS classes, no framework: `.sg-<component>`, `__part` for parts, `--variant` for variants, `.is-<state>` or ARIA attributes for state. Every value is a `--sg-*` custom property.

### Buttons
Small, keycapped and quiet.
- **Shape:** gently squared (5px), 26px tall, mono `control` label seated low (2px top padding).
- **Default:** Graphite Sunken fill, Hairline Strong edge, Ink label.
- **Primary:** one per container. Violet at 12% with a 60% violet edge; 20% on hover, 24% pressed. Never a solid fill.
- **Ghost:** the borderless title-bar button, 24px, Ink Dim label; on hover a 6% ink wash and Ink label.
- **Armed:** a destructive action waiting for its second press takes Failed Coral label and edge.
- **Large / Icon:** 30px tall with 12px inline padding; or a 28px square.
- **Disabled:** Ink Faint label on Hairline edge.

### Chips
- **Tag:** a quiet hairline mono chip (`meta`, Ink Subtle, 3px), such as `sample data`. A tag that acts (`esc`) is `.sg-tag--button`.
- **Filter chip:** toggles a filter; the selected chip uses the violet hand.
- **Count badge:** Needs-You Amber fill, `sg-text-on-accent` digits, 2px corners, 12px tall. Amber only.

### Cards / Containers
- **Card:** Graphite Sunken, Hairline edge, 6px corners, 12 × 14px padding; a 16px index column and a body column.
- **Attention card:** the needs-you card. Amber at 6% fill, amber at 40% edge, 6px corners, 10 × 12px padding. Selected or focused, its edge becomes a 2px violet ring.
- **Popover / Menu / Dialog:** Graphite Raised, Hairline Strong edge, overlay shadows. Dialogs sit on a scrim.

### Inputs / Fields
- **Style:** 30px tall, Graphite Sunken fill, Control Edge outline, 5px corners, sans `body` text; placeholder in Ink Subtle.
- **Focus:** the edge turns violet at 60%.
- **Inline edit** (`--edit`): 28px tall, 8px padding.
- **Switch and checkbox:** small (22 × 12px switch, 8px knob); on-state uses the violet hand.

### Navigation
- **Tabs:** equal-width cells, 34px, mono `control` in Ink Subtle. The selected tab is Ink with a 2px Ink underline that overlaps the bar's bottom hairline; the underline moves at 140ms.
- **Segmented group:** a zoom group of buttons and an `output`, 28px cells, 12px minus and plus strokes at 1.3.
- **Status bar:** 24px, mono `status`, counts per status with glyph and word, and a host connection dot.

### List Row
The workhorse. A 14px glyph column, a title in `body`, a right-aligned age in `meta`, and an optional meta line below. 8 × 10px padding, 5px corners; a 4% ink wash on hover, Graphite Sunken when open, Graphite Selected with a violet inset ring when selected. Group rows under a section head with its count.

### Status Glyphs
Five 12px inline SVGs on a 12 × 12 viewBox in `currentColor`, coloured by tone class:

- **run:** six braille dots, Running Frost. The dots light in turn over 1200ms; static under reduced motion.
- **wait:** filled diamond, Needs-You Amber.
- **done:** 1.5-stroke check, Done Sage.
- **err:** 1.5-stroke cross, Failed Coral.
- **idle:** 1.2-stroke ring, Ink Subtle.

Glyphs are `aria-hidden`; the word sits beside them, in the group head, or in the accessible name. There are no decorative icons and no logo; the name is set as `signal`, lowercase mono.

### Overlays
- **Tooltip:** Graphite Raised, Hairline Strong edge, 5px corners, 8 × 12px padding, up to 280px, after a 500ms delay.
- **Toast:** confirms what you just did, in `body`. Enters at 220ms, stays at least 3200ms, exits at 220ms.
- **Map label and callout:** labels drawn over content on an 86% Graphite Sunken scrim; a callout names why the hand is raised in 20 characters or fewer, with its status colour as the edge.

### Motion
Motion confirms cause and effect, nothing else. Hover and press colour at 80ms; switches and the tab underline at 140ms; toasts and dialogs at 220ms, `cubic-bezier(0.2, 0, 0, 1)` in and `cubic-bezier(0.4, 0, 1, 1)` out. Only opacity, transform and hover colour animate. `prefers-reduced-motion` or `data-motion="reduce"` removes all of it.

## Do's and Don'ts

### Do:
- **Do** reserve Needs-You Amber for things waiting on the owner, and show it everywhere that thing appears.
- **Do** pair every status glyph with its colour and its word.
- **Do** keep chrome flat: tone steps and 1px hairlines, shadows only on floating overlays.
- **Do** set machine facts in JetBrains Mono with tabular figures, and prose in Instrument Sans.
- **Do** separate facts with a middle dot (`deploy · production`) and give every section head a count.
- **Do** read semantic tokens (`sg-surface-*`, `sg-text-*`, `sg-status-*`), and edit `tokens/signal.tokens.json`, never the generated CSS.
- **Do** put app-specific tokens in an extension (`--sg-<app>-*`) that never redefines core names.
- **Do** use a 2px violet `:focus-visible` ring at a 1px offset, following each element's own radius.

### Don't:
- **Don't** let anything other than a waiting item tint, pulse or move for attention.
- **Don't** use violet for status, or a status colour for selection or the primary action.
- **Don't** fill the primary button with solid violet; it is a 12% tint with a 60% edge.
- **Don't** lift elements on hover or add shadows to bars, cards, rows or buttons.
- **Don't** set information in Ink Faint (`sg-text-disabled`); it is under 4.5:1.
- **Don't** add decorative icons, emoji or a logo. A new icon is a status or it is not drawn.
- **Don't** add spacing steps for optical values; sum existing tokens.
- **Don't** use radii above 6px outside dialogs (8px) and windows (10px).
- **Don't** write exclamation marks, "please", "oops", "successfully" or "simply".
