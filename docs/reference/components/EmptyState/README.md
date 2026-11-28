# EmptyState

The dashed frame that says a list is empty and what will appear there.

## When to use

- Any list, rail or panel that can be empty. `--fill` when the empty state should take the height of its container.

## What you provide

- `<div class="sg-empty">` with two short lines: what is true now, then what will land here.

## Anatomy

- Dashed `sg-border-default` hairline, `sg-radius-lg`, centred `body-small` text in `sg-text-subtle`.
- Minimum height `sg-size-empty-min-h`; `--fill` drops the minimum and fills the parent.

## Do and don't

- Do say what will appear: "agents that ask for a decision land here."
- Don't celebrate an empty list, and don't add an illustration.
