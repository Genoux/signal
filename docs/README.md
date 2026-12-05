# Signal docs

The principles, voice, tokens, naming and how to use Signal in an app are in
[reference/README.md](reference/README.md). Gaps and contrast checks are in [reference/gaps.md](reference/gaps.md).

## Files

| Path | What it is |
|---|---|
| `tokens/signal.tokens.json` | Core tokens (DTCG): colour, font, type roles, space, radius, border width, size, duration, easing, shadow, z. Source of truth. |
| `tokens/extensions/overview.tokens.json` | Overview's map tokens: ground, plates, lattice, creatures, slabs, HUD, projection and zoom constants. |
| `css/signal.css` | Generated custom properties (`--sg-*`), with Signal (dark) as the default and Fog under `[data-theme="fog"]`. Also hand-written base styles: selection, scrollbars, focus ring, keycap, tabular numerals, type-role classes and reduced motion. |
| `css/components.css` | The shared components. |
| `css/extensions/overview.css` | Generated `--sg-overview-*` properties. |
| `tokens/extensions/terminal.tokens.json`, `css/extensions/terminal.css` | The 16 ANSI colours (`--sg-terminal-*`) in Signal and Fog, for terminal views such as xterm.js. Status colours are Signal's own; in Fog, white and bright white are dark so emphasis stays readable. |
| `scripts/build.mjs` | Regenerates the files above from the JSON. |
| `.storybook/`, `stories/` | The Storybook: every component with its examples and controls, and the tokens. |

## Components

| Class | What it is |
|---|---|
| `.sg-btn`, `--primary`, `--ghost`, `--lg`, `--icon`, `.is-armed` | 26px keycapped button. Use one primary per container. Ghost is the borderless title-bar button (24px). `--lg` is 30px, `--icon` a 28px-wide icon-only button, `.is-armed` the confirm-destructive state. |
| `.sg-icon-btn`, `--bordered` | 24px borderless icon button; `--bordered` is the 22px bordered one. |
| `.sg-switch` | Track and knob, driven by `aria-pressed` or `aria-checked` on its parent, or `.is-on`. |
| `.sg-checkbox` | 16px box; `.is-checked`, `aria-checked`, or inside `.is-done`. |
| `.sg-chip` | 26px filter toggle with a count; `aria-pressed`, `.is-zero`. |
| `.sg-input`, `--edit`, `--mono` | 30px field; `--edit` is the 28px inline rename, `--mono` holds machine text. |
| `.sg-link`, `--subtle`, `--underlined`, `.is-armed` | Inline link button. |
| `.sg-dot`, `--done`, `--err`, `--pulse` | 8px connection dot. |
| `kbd`, `.sg-kbd` | Keycap (in `signal.css`). |
| `.sg-tag`, `--button` | Hairline mono chip (`sample data`). `--button` makes it act (`esc`). |
| `.sg-badge` | Yellow count badge. |
| `.sg-tabs` / `.sg-tab[aria-selected]`, `.sg-tab__count` | Underline tabs in equal cells across the bar. |
| `.sg-nav`, `__group`, `__item`, `__label`, `__meta`, `__count`, `--wait`, `__actions`, `__fold`, `__children`; `.is-unread`, `.is-ended` | Sidebar navigation: rows that fold their children, `aria-current` for the current one. |
| `.sg-tabstrip`, `__tab`, `__open[aria-current]`, `__label`, `__close`, `__end`, `__meta`, `__count`; `.is-unread` | Closable tabs for open documents, left to right, with the bar's own facts at its end. |
| `.sg-section-head`, `__count`, `--wait/--err/--done` | Uppercase mono list head, always with a count (`needs you` `2`). |
| `.sg-attn`, `--err` and `__title`, `__meta`, `__status`, `__age`, `__cmd`, `__question`, `__where`, `__actions`; `.sg-prompt` | Attention card: the yellow "needs you" card. Add `.is-selected` for the 2px accent ring. |
| `.sg-row` and `__title`, `__age`, `__meta`; `--err`, `--menu`, `--task`, `--blocked`, `.is-selected`, `.is-open` | List row: glyph, title, age, meta line. More parts: `__summary`, `__where`, `__actions`, `__hint`, `__details`, `__children`, `__age-value`, `__reveal`. Insets come from `--sg-row-*` properties. |
| `.sg-group`, `--wait`, `.is-collapsed`; `__head`, `__toggle`, `__count`, `__chevron`, `__action`, `__body` | Grouped list: one bordered container with a head and roomier rows (12 x 14 inset). |
| `.sg-stats`, `.sg-stat`, `--wait`, `.is-zero` | Stat strip: count over label, each cell jumps to a group. |
| `.sg-summary`, `__line`, `.is-need` | Labelled summary lines inside a row. |
| `.sg-detail`, `__label`; `.sg-kv`, `__label`, `__value` | Label/value lines. |
| `.sg-card`, `__index`, `__title`, `__body`, `__label`, `__actions` | Quiet bordered block with a lead column. |
| `.sg-empty`, `--fill`; `.sg-lead` | Empty-state frame; intro sentence. |
| `.sg-popover`, `--panel`, `__section`, `__title`, `__legend`, `__keys`, `__rule` | Menu and legend panel; `--panel` is a tall one pinned to a pane's edge. |
| `.sg-dialog`, `--center`, `__title`, `__actions`; `.sg-backdrop` | Dialog and its scrim. `__actions` holds the answers, cancel first. |
| `.sg-menu`, `__item`, `--danger` (on `.sg-popover`) | Action menu: an icon and a verb per row. |
| `.sg-palette`, `__search`, `__input`, `__list`, `__group`, `__item`, `__title`, `__meta`, `__empty`, `__footer` | Command palette: search, then act (Ctrl+K). |
| `.sg-form`, `.sg-field`, `__label`, `__help`, `__error` | Form stack and field: label, control, help or error (`aria-invalid`, `aria-describedby`). |
| `.sg-select` (wraps `<select>`), `.sg-textarea` | Native select and textarea in the input's well. In Chromium 135+ the open list is Signal's (`appearance: base-select`). |
| `.sg-select > button[role=combobox]`, `.sg-listbox`, `__option`, `.is-active` | Dropdown list drawn the same in every browser; the app wires the keyboard. |
| `.sg-choices`, `.sg-choice`, `.sg-radio` | Native radio group with its legend and labels. |
| `.sg-table`, `__num`, `__mono`, `tr[aria-selected]` | Data table: uppercase heads, tabular numbers right-aligned. |
| `.sg-banner`, `--wait/--err/--done`, `__text`, `__actions` | Message about the whole view; grey unless it is that status. |
| `.sg-disclosure`, `__body` (on `<details>`) | Native show/hide with the turning chevron. |
| `.sg-skeleton`, `--block` | Still loading placeholders; `--sg-skeleton-w` sets a line's width. |
| `.sg-progress` (on `<progress>`) | Progress in the running colour; still when indeterminate. |
| `.sg-visually-hidden` | Read by screen readers, not drawn. |
| `.sg-flash` | Accent wash for where a click landed. |
| `.sg-minimap`, `.sg-edge-marker` | Overview map HUD. Need `extensions/overview.css`. |
| `.sg-statusbar`, `__keys`, `__spacer`, `.sg-status-item--{brand,wait,done,err,idle}`, `.sg-status-host` | Status bar; items are 22px buttons that open a popover. |
| `.sg-tooltip` and `__kicker`, `__title`, `__meta`, `__code` | Tooltip (the app positions it). |
| `.sg-toast`, `.is-hidden` | Toast. The app removes it after `--sg-duration-toast-min`. |
| `.sg-segmented` | Zoom/segmented group: `<button>` and `<output>` cells. |
| `.sg-map-label`, `--machine`, `--plot`, `.is-dragging` | Label drawn over content. |
| `.sg-callout`, `--err/--run/--done`, `--pointer` | Status callout with a border in the status colour at 70%. |
| `.sg-icon` with `.sg-tone-{run,wait,done,err,idle,you}` | Status glyphs. The inline SVG snippets are at the end of `components.css`. |

Components use only `--sg-*` properties. Overview's build used some optical values that fall off the scale (7, 9 and 14px). These are written as sums of tokens, for example `calc(var(--sg-space-6) + var(--sg-border-width-hairline))`.

## Changes in 0.2.0

Overview's current UI wins. Values that moved, and why:

| Token | Was | Now | Source |
|---|---|---|---|
| `size.tabBar` | 32px | 34px | Overview `.tabs` |
| `size.controlLg` | 32px | 30px | Overview field and add button |
| `type.display` | 600, -0.2px | 500, -0.1px | Overview `.today h2`, `.set-h h2` (500, -0.005em) |
| `shadow.popover`, `shadow.dialog` (Signal) | 0 8 24 -8 and 0 24 60 -24 at 50% | 0 10 28 at 55% | Overview `.pop`, `.dlg` |
| `overlay.scrim` (Signal) | base.side at 72% | black at 45% | Overview `.dlg-back` |

New tokens: `size.iconXs`, `controlXs`, `dotLg`, `switchW/H/Knob`, `groupHead`, `emptyMinH`, `labelSm/Md`, `popoverMinW/MaxW`; `space.14`, `space.20`; `radius.box` (4px), `radius.dialog` (8px); `borderWidth.control` (1.5px); `type.itemTitle` (13.5px), `caption` (12px), `figure` (15px mono); `duration.disclosure`, `flash`, `pulse`; `easing.settle`. Fog keeps its own popover, dialog and scrim values.

`.sg-tabs` is now equal cells, `.sg-section-head` is left-aligned with a `__count`, `.sg-statusbar` items are padded 22px buttons, and `.sg-input` is 30px. The shell keeps the 340px `size.rail` token; Overview's own rail is `minmax(400px, 32%)`.
