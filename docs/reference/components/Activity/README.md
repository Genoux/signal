# Activity

Long work that runs on its own (indexing a project, a shoot): what it is, how long it has run, and what it touches now.
Quiet enough to ignore, live enough to glance at.

## When to use

- Work that takes minutes and needs nothing from the owner, shown where it belongs: a page, a sidebar row, a panel, or
  floating over a canvas.
- Not for something that needs the owner: that is a Banner. Not for a wait under a few seconds: that is a Progress bar
  or nothing.

## What you provide

- `<section class="sg-activity" aria-label>` holding a `__head`: the running glyph (`sg-tone-run`), a `__title` (the
  work, and its step after a middle dot) and a `__meta` (elapsed time in a `<time>`, or a count such as `3 of 7`).
- Optionally `__now`, the one thing it touches now (a file, a URL), and a `.sg-progress` for work of a known size.
- Optionally `__steps`, an `<ol>` of recent steps, each `<li>` a glyph and a `<span>`; the step in progress is
  `.is-current`.
- Add `.sg-hud` to float it over a canvas.
- When it ends: done swaps the glyph for the check and stops the clock; a failure is `--err` with the cross glyph and
  the reason in `__now`, which then wraps.

## Anatomy

- `sg-space-10` × `sg-space-12` inside, parts `sg-space-6` apart. Flat by default, so it sits on whatever holds it.
- Title in mono `control`, `sg-text-primary`; meta in `meta`, `sg-text-subtle`, tabular. `__now` in `meta`,
  `sg-text-secondary`, one line with an ellipsis. Steps in `meta`, `sg-text-subtle`; the current one secondary.
- `--err` tints `__now` `sg-status-err-fg`.

## Do and don't

- Do update `__now` as often as the work moves; it is not a live region, so a screen reader is not flooded. Announce
  the start and the end in the app's own status region.
- Don't colour a running activity: running is the faintest status.
