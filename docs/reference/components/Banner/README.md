# Banner

A message about the whole view, with an action when there is one.

## When to use

- State that holds until it changes: a machine is offline, summaries are failing, agents need you.

## What you provide

- `<div class="sg-banner" role="status">` with the glyph, `__text` and optional `__actions`. `role="alert"` for a failure.
- Grey by default. A tone only when the message is that status: `--err`, `--done`, and `--wait` only for something that needs the owner.

## Anatomy

- Minimum 30px, `body-small` type, `sg-surface-raised`, hairline `sg-border-subtle`, `sg-radius-md`.
- Tones use the status `-bg` fill and `-border` edge, with the glyph in the status `-fg`.

## Do and don't

- Do name what happened and what is wanted.
- Don't use a banner to confirm what the person just did; that is a Toast.
