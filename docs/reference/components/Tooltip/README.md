# Tooltip

A short label for the control under the pointer: what an icon button does, or the shortcut for a button. Give it a
title and it becomes the rich kind, a small summary of the item under the pointer.

## When to use

- On hover or keyboard focus, after `sg-duration-tooltip-delay`, for an icon-only control or a truncated name.
- The rich kind on hover of an item whose details would otherwise need a click (a map item, a row cut short).

## What you provide

- `<span class="sg-tooltip" role="tooltip">` with the label, and optionally a `<kbd class="sg-kbd">` shortcut after it.
  Point the anchor at it with `aria-describedby`.
- The rich kind holds an optional `__kicker`, a `__title`, a `__meta` line (a status glyph and a middle-dot line such as
  `done · edited 2h ago`) and an optional `__code`.
- `data-side="top|bottom|start|end"`: the side of the anchor it sits on, which draws the arrow. Set `--sg-arrow-at`
  when the anchor is not centred on that edge.
- Positioning is the app's job.

## Anatomy

- Plain: padding `sg-space-4` × `sg-space-8`, type `body-small`. Rich: padding `sg-space-8` × `sg-space-12`.
- `sg-surface-tooltip`, the lightest surface, with a `sg-border-default` hairline, radius `sg-radius-md`, shadow
  `sg-shadow-tooltip`, stacked at `sg-z-tooltip`. Maximum width `sg-size-tooltip-max-w`.
- The arrow is `sg-space-8` square and shares the fill and border.

## Do and don't

- Do keep a plain tip to a few words; the control's own label says the rest.
- Do repeat the status word in the meta line beside the glyph.
- Don't put actions or links in a tooltip: it vanishes when the pointer leaves. Use a popover.
