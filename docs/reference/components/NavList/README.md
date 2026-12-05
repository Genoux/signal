# NavList

A sidebar's navigation: rows with a glyph and a label, then a meta and a count. A row can fold its children under it.

## When to use

- The app's own places (overview, tasks), then the things the owner opened (projects and their sessions).
- A settings page's sections.
- Not for content lists with a status and a summary; that is a ListRow.

## What you provide

- `<nav class="sg-nav" aria-label>` holding `.sg-nav__item` rows: an `<a>` or `<button>`, or a focusable `<div role="link">`
  when the row holds buttons of its own (fold, actions), whose clicks the app stops from reaching the row.
- In a row, in order: a glyph (`.sg-icon`), `__label`, then any of `__meta` (an age, a machine), `__count`
  (`--wait` when it counts what waits on the owner), a status glyph, and `__actions` with `.sg-icon-btn`s.
- The current row takes `aria-current="page"`.
- A parent row starts with a `<button class="sg-nav__fold" aria-expanded>` holding a chevron; its children follow it in
  `.sg-nav__children`. Set `disabled` and `aria-expanded="false"` on the fold of a row with no children: it stays, closed and
  still (no hover), so every label starts at the same place.
- `.is-unread` on a row that stopped on something the owner has not seen; `.is-ended` on one that is over.
- `.sg-nav__group` around a parent row and its children makes them one folder. Folders sit on the sidebar itself;
  the one holding the current row (any `aria-current` inside) is outlined, so you know which folder you are in.

## Anatomy

- Rows are `sg-size-control-lg` tall in `body` type, `sg-text-secondary`, `sg-radius-md`, 2px apart; children are
  `sg-size-control-md` in `body-small`, stepped in like a folder tree: their glyph sits under the parent's label,
  their highlight spans the row.
- Hover is `sg-state-hover`; the current row is `sg-surface-selected` in `sg-text-primary`. Selection is surface, not
  accent.
- A parent's label is medium weight. The fold's chevron turns over `sg-duration-disclosure`.
- A group is `sg-space-2` inside, `sg-radius-lg`, with a transparent hairline border; the current one is
  a 40% wash of `sg-surface-sunken` with a `sg-border-subtle` hairline, so nothing shifts when the outline moves. The fold sits
  `sg-space-6` from its label and answers hover like an icon button (`sg-state-hover-control`).
- Unread: label medium in ink, and a `sg-size-dot` accent dot under the parent's fold: the owner's attention, not a
  status.
- Actions show on hover, on focus within the row, and on the current row.

## Do and don't

- Do head each section with a SectionHead and its count.
- Don't colour a row for its status; put the status glyph at its end.
