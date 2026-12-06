# CommandPalette

Search, then act: a query field over grouped results, opened with Ctrl+K.

## When to use

- Jumping to anything in an app (projects, documents, settings) and running its actions from the keyboard.
- Not for picking a value in a form; that is a Listbox.

## What you provide

- `.sg-backdrop` and `<div class="sg-palette" role="dialog" aria-modal="true" aria-label>` mounted together.
- `__search` holding a glyph and `<input class="sg-palette__input" role="combobox" aria-expanded aria-controls
  aria-activedescendant aria-autocomplete="list">`.
- `<ul class="sg-palette__list" role="listbox">` with `<li class="sg-palette__group" role="presentation">` heads and
  `<li class="sg-palette__item" role="option" id>` rows: a glyph, `__title` (wrap the matched text in `<mark>`),
  then `__meta` and a keycap when the row has a shortcut.
- `__empty` when nothing matches: say what was searched and what to try. `__footer` lists the keys.
- The behaviour, which Signal does not ship (it has no JavaScript), following the WAI-ARIA APG combobox with a
  listbox popup:
  - Ctrl+K opens it (and `/` where typing is not expected). Focus goes to the field and stays there.
  - Typing filters; the first result is active. Up and Down move `.is-active`; the field's `aria-activedescendant`
    names the active row.
  - Enter runs the active row and closes. Escape or a click on the backdrop closes without acting.
  - On close, focus returns to where it was.

## Anatomy

- Width `sg-size-palette-w` (640px), under the title bar like a Dialog, on `sg-surface-overlay` with
  `sg-shadow-dialog`. It enters with the dialog's fade and drop.
- The field is 46px tall in `terminal` type. Rows are 30px (`sg-size-control-lg`), 2px apart; the active row takes
  `sg-state-hover-control`. Group heads are uppercase `section` type.
- The match is set in semibold, not coloured: colour stays for status and for the owner's hand.

## Do and don't

- Do put the most likely result first; Enter should usually be right.
- Don't show more than one group of actions; a long palette is a menu bar in disguise.
