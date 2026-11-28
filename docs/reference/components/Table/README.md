# Table

Rows of data with uppercase heads and tabular numbers.

## When to use

- Several things compared on the same columns: machines, sessions, runs.

## What you provide

- `<table class="sg-table">` with `<th scope="col">` heads. `__num` on number cells and their head; `__mono` for machine values. `aria-selected="true"` on the selected row.

## Anatomy

- Rows `sg-size-row-table` (32px), hairlines between rows, heads in `section` type.
- Numbers right-aligned and tabular. The selected row takes `sg-surface-selected` and a 2px accent edge.

## Do and don't

- Do right-align every number column, head included.
- Don't use a table for layout or for a list of one column.
