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

<!-- impeccable:design-map -->
Name: signal
Colors: primary: hand-violet #888ff7; secondary: needs-you-amber #fec04a; tertiary: done-sage #86c2a2; neutral: graphite-ground #202123; tertiary: failed-coral #f26b59; tertiary: running-frost #cad0d7 (+10 more in the sidecar)
Fonts: Instrument Sans (display, headline, title, body, body-small); JetBrains Mono (terminal, control, meta, section, badge)
Spacing: 2 2px, 4 4px, 6 6px, 8 8px, 10 10px, 12 12px, 14 14px, 16 16px, 20 20px, 24 24px, 32 32px, 48 48px
Radius: hair 2px, sm 3px, box 4px, md 5px, lg 6px, dialog 8px, window 10px, full 9999px
North Star: "The Quiet Instrument Panel"
Rules:
- The One Lamp Rule. Amber means "waiting on you" and nothing else.
- The Grey-Unless Rule. An element is grey unless it is one of four statuses (run, wait, done, err) or the owner's hand (violet).
- The Semantic Layer Rule. Components read `sg-surface-*`, `sg-text-*`, `sg-border-*`, `sg-accent-*`, `sg-status-*` and friends.
- The Mono-For-Machines Rule. Names, paths, numbers, commands, controls and labels are mono.
- The Tabular Rule. Every number that updates (ages, counts, zoom, coordinates) uses tabular figures, via `meta`, `status`, `badge`, `.sg-num`, `output` or `time`.
- The Lowercase Label Rule. Mono labels are lowercase (`open in editor`, `retry`); only section heads are uppercase, through the `section` role.
- The No-Lift Rule. State is shown with rings and borders, never with lift.
Elevation:
- Tooltip: sg-shadow-tooltip
- Toast: sg-shadow-toast
- Popover: sg-shadow-popover
- Dialog: sg-shadow-dialog
Don't:
- Don't let anything other than a waiting item tint, pulse or move for attention.
- Don't use violet for status, or a status colour for selection or the primary action.
- Don't fill the primary button with solid violet; it is a 12% tint with a 60% edge.
- Don't lift elements on hover or add shadows to bars, cards, rows or buttons.
- Don't set information in Ink Faint (`sg-text-disabled`); it is under 4.5:1.
- Don't add decorative icons, emoji or a logo.
- Don't add spacing steps for optical values; sum existing tokens.
- Don't use radii above 6px outside dialogs (8px) and windows (10px).
- Don't write exclamation marks, "please", "oops", "successfully" or "simply".
Map: docs/reference/gaps.md
Map: tokens/signal.tokens.json
Full: .impeccable/design-full.md (read a section when you need its detail)
