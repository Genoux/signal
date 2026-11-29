# Input

A single-line text field.

## When to use

- Short text: an address, a name, a new task. Inside a form, wrap it in a FormField.
- `--edit` for renaming in place, where the field replaces the text it edits.

## What you provide

- `<input class="sg-input" type="text">` with a `<label>` or an `aria-label`. Set `aria-invalid="true"` when its value is wrong.
- `--mono` when the value is machine text: a path, a model id, a URL, a host. It takes the `terminal` type, as the palette's field does.

## Anatomy

- 30px (`sg-size-control-lg`), `body` type, `sg-surface-sunken` well, `sg-radius-md`.
- The edge is `sg-border-control`, which reaches 3:1 on every surface. Focus turns it `sg-accent-border`; invalid turns it `sg-status-err-border`.
- `--edit`: 28px, `title` type, accent edge always on.

## Do and don't

- Do use a placeholder as an example, never as the label.
- Don't disable a field to explain something; say why in help text.
