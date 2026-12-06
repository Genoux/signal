# Banner

A message about the whole view, with an action when there is one.

## When to use

- State that holds until it changes: a machine is offline, summaries are failing, approvals need you.

## What you provide

- `<div class="sg-banner" role="status">` with the glyph, `__text` and optional `__actions`. `role="alert"` for a failure.
- Grey by default. A tone only when the message is that status: `--err`, `--done`, and `--wait` only for something that needs the owner.
- `--float` for one line floating over the page, positioned by the app: `__text` holds a `__title` ("Not
  exported yet.") and a `__note` (the way forward), and at most one action. A long note truncates, so repeat it in `title`.
  A tone's tint is laid over the overlay surface, so the canvas never shows through.

## Anatomy

- Minimum 30px, `body-small` type, `sg-surface-raised`, hairline `sg-border-subtle`, `sg-radius-md`.
- `sg-space-12` at the start and the end; with an action, `sg-space-8` at the end, the same as above and below it while the banner is one line (always, when floating).
- Floating: `body` type, `sg-surface-overlay`, hairline `sg-border-default`, `sg-radius-lg`, `sg-shadow-popover`,
  as wide as its words up to `sg-size-banner-w` (576px).
- Tones use the status `-bg` fill and `-border` edge, with the glyph in the status `-fg`.

## Do and don't

- Do name what happened and what is wanted.
- Don't use a banner to confirm what the person just did; that is a Toast.
