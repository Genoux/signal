# FormField

A label, a control, then help or an error. `.sg-form` stacks fields.

## When to use

- Every form control that is not alone on its screen. For the label beside the control, see FormRows.

## What you provide

- `<form class="sg-form">` holding `<div class="sg-field">`: a `<label class="sg-field__label" for>`, the control, and `__help` or `__error` tied to it with `aria-describedby`.
- On an error, `aria-invalid="true"` on the control and an `__error` with the cross glyph and a sentence that says how to fix it.

## Anatomy

- Fields 16px apart (`sg-space-16`); label, control and help 6px apart.
- Label in mono `control` type, `sg-text-secondary`. Help in `body-small`, `sg-text-subtle`. Error in `sg-status-err-fg`.

## Do and don't

- Do say what is wanted: "A port is a number from 1 to 65535."
- Don't show an error before the person has left the field.
