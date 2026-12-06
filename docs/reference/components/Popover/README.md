# Popover

A floating panel for legends, lists and keys. Menus are popovers too.

## When to use

- Detail that belongs to a control: what the status bar's counts are, which keys work.

## What you provide

- `<div class="sg-popover">` with an optional `__title`, content, `__rule` separators, `__legend` and `__keys`. Positioning, opening and closing are the app's job.
- `data-side="top|bottom|start|end"`: the side of its control it opens on, which draws an arrow back to it (see Tooltip). Leave it off for a menu or a panel pinned to an edge.

- `--panel` for a whole side task (a summary, a journey, a list): a tall popover pinned to a pane's edge, scrolling inside. Its content is `__section`s, padded and divided by edge-to-edge hairlines.

## Anatomy

- Width between `sg-size-popover-min-w` and `sg-size-popover-max-w`, `sg-surface-overlay` (a step lighter than any panel, so it never reads as part of the page) with a `sg-border-default` hairline, `sg-radius-lg`. A panel is `sg-size-panel-w` wide (less a margin on narrow panes), with no padding of its own.
- It floats, so it casts `sg-shadow-popover` and sits on `sg-z-popover`.

## Do and don't

- Do close it on Escape and on a click outside, and return focus to its control.
- Don't put a form in a popover; use a Dialog.
