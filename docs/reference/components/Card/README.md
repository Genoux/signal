# Card

A quiet raised block: a head with a title and a short fact at its end, a sentence of body, then actions at the end.

## When to use

- A standalone item with a sentence of context and at most two actions: a finished job, a warning to read, a step.
- Not for rows of a list: use a list row or a grouped list.

## What you provide

- `<article class="sg-card">` holding:
  - `__head` with `__title` and an optional `__meta` (an age, a count, a percentage);
  - `__body`, a `<p>`;
  - optionally `__actions`: plain buttons first, the `.sg-btn--primary` last, so the primary sits at the end.

## Anatomy

- `sg-surface-raised`, hairline `sg-border-subtle`, `sg-radius-lg`, flat. Padding `sg-space-12` × `sg-space-14`.
- Title `body-strong`; meta `meta` in `sg-text-subtle`, tabular, on the title's baseline. Body `body-small` in
  `sg-text-secondary`. Actions align to the end, `sg-space-12` below the body.

## Do and don't

- Do keep one action, two at most.
- Don't nest cards, and don't put them inside a grouped list.
