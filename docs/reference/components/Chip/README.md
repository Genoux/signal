# Chip

A filter toggle with a count: `2 waiting`, `4 running`.

## When to use

- Filtering a list by status, where the count is part of the decision.

## What you provide

- A `<button class="sg-chip" type="button" aria-pressed="true">` with the status glyph, the count in `<b>`, then the word.
- `.is-zero` when the count is 0: it stays, dimmed, so the set of filters does not jump.

## Anatomy

- 26px (`sg-size-button`), mono `control` type, `sg-radius-md`, hairline border.
- Pressed (`aria-pressed="true"`) takes the accent fill: the owner's hand.
- The label is centred by the shared mono centring rule; the glyph stays on the box's centre.

## Do and don't

- Do keep the word beside the count: the glyph alone is never the signal.
- Don't use a chip as a button that does something once; it toggles a filter.
