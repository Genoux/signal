# Link

A button that reads as text: secondary actions inside a sentence or a meta line.

## When to use

- Actions that sit inline: `show archived`, `open folder`. `.is-armed` for one that is about to destroy something, `--subtle` for the quietest.

## What you provide

- `<button class="sg-link" type="button">` when it acts, or an `<a>` with the same class when it goes somewhere.

## Anatomy

- Inherits the surrounding type. `sg-text-link`, underlined on hover; `--underlined` keeps a faint underline at rest.
- `.is-armed` is `sg-status-err-fg`. `--subtle` is `sg-text-subtle`.

## Do and don't

- Do keep the label a verb or a destination in lowercase mono when it sits in a meta line.
- Don't use a link for the main action of a view; that is a primary Button.
