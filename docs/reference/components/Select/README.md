# Select

A native select in the input's well, with a drawn chevron.

## When to use

- One choice from a list too long for radios.

## What you provide

- `<span class="sg-select"><select>…</select></span>` with a `<label>` or `aria-label` on the select.
- In Chromium 135+ (`appearance: base-select`) the open list is drawn like a Listbox, with the check in the accent.
  Elsewhere it is the platform's own list. Where that must not happen, use a Listbox.

## Anatomy

- 30px (`sg-size-control-lg`), `body` type, `sg-surface-sunken`, `sg-border-control` edge, `sg-radius-md`.
- The chevron is drawn by the wrapper in `sg-text-secondary`, so no image ships.

## Do and don't

- Do use radios when there are three choices or fewer.
- Don't rebuild the list in JavaScript where a Select works: the native one is accessible for free.
