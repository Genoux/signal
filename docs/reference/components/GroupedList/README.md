# GroupedList

One bordered container per status: a head with a toggle and count, then rows separated by hairlines.

## When to use

- A rail or panel that lists work by status. Rows inside can open to show details and nested sessions.

## What you provide

- `<div class="sg-group">` with `__head` (a `__toggle` button with `aria-expanded`, glyph, word and `__count`, an optional `__action`, then `__chevron`) and `__body` holding ListRows.
- `--wait` on the needs-you group; `.is-collapsed` folds the body.
- Rows: `.is-open` shows `__details`; `__children` nests a compact session list; `--blocked` marks a row waiting on something else.

## Anatomy

- Head `sg-size-group-head`, rows on a 12 by 14 inset, hairlines between rows, `sg-radius-lg` container.
- The chevron turns over `sg-duration-disclosure`.

## Do and don't

- Do keep the count in the head; it is the group's name as much as the word.
- Don't put cards inside a group.
