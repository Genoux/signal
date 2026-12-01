# Dialog

A modal window over a scrim: a title, a sentence, a field or two, then the answers.

## When to use

- A decision that must be made before going on, or a short form.
- `--center` for a short dialog whose height barely changes; the default sits under the title bar.
- `--confirm` (with `--center`) for the one question before a destructive action: "Remove project".

## What you provide

- `.sg-backdrop` and `<div class="sg-dialog" role="dialog" aria-modal="true" aria-labelledby="…">` mounted together, with `__title`, a `.sg-lead` sentence, content, and `__actions`: cancel first, the action last.
- The app traps focus inside, closes on Escape, and returns focus to what opened it.

## Anatomy

- Width `min(sg-size-dialog-md, 100vw − 32px)`, `sg-surface-overlay`, `sg-radius-dialog`, `sg-shadow-dialog`, `sg-z-dialog`. The scrim is `sg-overlay-scrim`.
- **Confirm:** width `min(sg-size-dialog-sm, 100vw − 32px)`, padding `sg-space-16` by `sg-space-20`. `__heading` is the sentence-case title in `sg-type-title`, `sg-text-primary` (where `__title` is the small uppercase label). The `.sg-lead` follows at `sg-space-6`; a `<b>` in it, the thing acted on, takes `sg-type-body-strong-weight` in `sg-text-primary`. The action is `.sg-btn--danger`.

## Do and don't

- Do name the action on its button: "remove", not "ok".
- Don't put a keycap on a destructive action, and don't make it the Enter default: a slip of the key should never remove something.
- Don't open a dialog for news; that is a Toast or a Banner.
