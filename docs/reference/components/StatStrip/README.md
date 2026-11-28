# StatStrip

A row of counts over labels, each one a jump to its group.

## When to use

- Above a grouped list, to show every group's size at once.

## What you provide

- `<div class="sg-stats">` with one `<button class="sg-stat">` per group: `__value` then `__label`. `--wait` on the needs-you cell, `.is-zero` on an empty one.

## Anatomy

- Equal cells, `figure` type for the value (tabular), `meta` for the label, hairline borders, `sg-radius-md`.
- `--wait` takes the wait tint and edge; `.is-zero` dims the cell.

## Do and don't

- Do keep the order of the groups below.
- Don't show a count that is not a group on the same screen.
