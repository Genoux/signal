# Progress

A native progress bar, in the running colour.

## When to use

- Work with a known size: `indexing · 4 of 7`. Without a value it is indeterminate.

## What you provide

- `<progress class="sg-progress" max value>` named by a visible label through `aria-labelledby`.

## Anatomy

- 4px track (`sg-size-progress`), `sg-radius-full`, fill `sg-status-run-fg`: running is the faintest status.
- Indeterminate shows a still third of the track. It does not move: motion there would only be decoration.

## Do and don't

- Do put the count in the label.
- Don't use progress for a wait under a second.
