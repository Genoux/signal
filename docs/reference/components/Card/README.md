# Card

A quiet bordered block with a lead column: an index, a title, a body, then actions.

## When to use

- A numbered decision or step that needs a sentence of context.

## What you provide

- `<div class="sg-card">` with `__index`, `__title`, `__body` (an optional `__label` first) and `__actions`.

## Anatomy

- Grid of a `sg-size-icon-lg` lead column and the content, hairline `sg-border-subtle`, `sg-radius-lg`, flat.

## Do and don't

- Do keep one action, two at most.
- Don't nest cards, and don't put them inside a grouped list.
