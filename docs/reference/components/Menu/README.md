# Menu

A popover of actions: an icon and a verb per row.

## When to use

- Right-click and `⋯` menus on a project, a document or a task.

## What you provide

- `<div class="sg-popover sg-menu" role="menu">` with `<button class="sg-menu__item" role="menuitem">` rows, each an `aria-hidden` 14px glyph and a verb. A row with a key ends in its keycap (`<kbd>`), with `aria-keyshortcuts` on the row. `.sg-popover__rule` splits groups. The destructive action comes last with `--danger`.
- The app handles arrow keys, Escape and focus return, as the WAI-ARIA menu pattern describes.

## Anatomy

- Rows `sg-size-control-md` tall, `body` type, `sg-radius-md`; hover and focus take `sg-state-hover-control`.
- The glyph sits as far from the row's start as from its top and bottom; a keycap stretches to the row minus 3px on every side, at its end.
- Disabled rows are `sg-text-disabled`. `--danger` is `sg-status-err-fg`.

## Do and don't

- Do use verbs: "rename", "remove".
- Don't add titles or descriptions to a menu row.
