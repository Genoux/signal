# TaskRow

A list row led by a checkbox: the owner's own notes.

## When to use

- Task lists the owner writes and closes by hand.

## What you provide

- `<div class="sg-row sg-row--task">` with a Checkbox, `__title`, and `__age` holding `__age-value` and a `__reveal` remove button. `.is-done` strikes it through; `.is-linked` when the task is tied to another item and opens it.

## Anatomy

- Lead column `sg-size-icon-lg`. The remove button takes the age's place on hover or focus, and both stay visible on touch.
- Done: title in `sg-text-subtle` with a `sg-text-disabled` strike.

## Do and don't

- Do keep the remove button reachable by keyboard; it shows on focus.
- Don't let a model write tasks into this list; it is the owner's.
