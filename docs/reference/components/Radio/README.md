# Radio

Native radios in a group: one choice of a few.

## When to use

- Two to five exclusive choices that should all be visible.

## What you provide

- `<fieldset class="sg-choices">` with a `<legend>`, and one `<label class="sg-choice">` per option holding `<input class="sg-radio" type="radio" name>` and its words.

## Anatomy

- 16px circle (`sg-size-icon-lg`), 1.5px `sg-border-strong` edge. Chosen: `sg-accent-solid` edge and dot.
- The whole label is the hit area. Disabled options are `sg-text-disabled`.

## Do and don't

- Do preselect the sensible default.
- Don't use radios for a setting that applies at once; that is a Switch.
