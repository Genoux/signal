# FormRows

A form laid out in rows: the label beside its control. `.sg-form--rows` on a `.sg-form`.

## When to use

- Settings in a panel or a dialog, where each row is one short choice and a column of labels reads faster than a stack.
- Use the stacked FormField for anything longer, or where a label is a machine word.

## What you provide

- The FormField markup, with `sg-form--rows` added to the form: `<div class="sg-field">` holding a `<label class="sg-field__label" for>`, the control, and `__help` or `__error`.
- `sg-field--top` on a field whose control is taller than one line (a textarea, a group of choices), so the label sits on its first line.

## Anatomy

- Label column `sg-size-form-label` (80px), `sg-space-8` to the control, which fills the rest. Rows `sg-space-4` apart, each at least `sg-size-control-lg` (30px) tall.
- The label is prose here: `body-small`, sentence case, `sg-text-secondary`. Help and errors sit under the control, clear of the label column.
- A select fills its column.

## Do and don't

- Do keep labels to a word or two; a longer one wraps inside the column.
- Don't mix rows and stacked fields in one form.
