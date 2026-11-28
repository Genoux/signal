# IconButton

A square button that is only a glyph: close, go to, remove.

## When to use

- Where the glyph is understood at a glance and space is short: a title bar, the end of a row.
- `--bordered` when it sits on a row and has to read as a control, not as part of the row.

## What you provide

- A `<button class="sg-icon-btn" type="button" aria-label="Close">` holding an `aria-hidden` SVG. The `aria-label` is the only name it has.

## Anatomy

- 24px square (`sg-size-control-sm`), borderless, `sg-radius-md`. Hover takes `sg-state-hover-control`.
- `--bordered`: 22px (`sg-size-control-xs`) with a `sg-border-default` hairline.
- The glyph is 12px in `currentColor`, `sg-text-secondary` at rest.

## Do and don't

- Do give every icon button an `aria-label` with a verb: "Close", "Remove task".
- Don't use an icon button for an action people need to discover; use a Button with a word.
