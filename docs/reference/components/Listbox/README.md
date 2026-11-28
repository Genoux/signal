# Listbox

A dropdown list that looks the same in every browser: a select-style trigger that opens a popover of options.

## When to use

- Choosing one value where the platform's own select list would break the look: in Overview (WebKitGTK) and Firefox,
  whose native list Signal cannot style.
- In Chromium 135+ a plain Select already opens a Signal-styled list. Prefer it there: the browser does the work.

## What you provide

- The trigger: `<span class="sg-select"><button type="button" role="combobox" aria-haspopup="listbox"
  aria-expanded aria-controls="list-id" aria-labelledby="label-id">` holding the chosen value.
- The list: `<div class="sg-popover sg-listbox" role="listbox" id="list-id">` with
  `<div class="sg-listbox__option" role="option" id aria-selected>` rows. `aria-disabled="true"` for one that cannot
  be chosen.
- The behaviour, which Signal does not ship (it has no JavaScript), following the WAI-ARIA APG select-only combobox:
  - Enter, Space, Down or a click opens the list on the chosen option. Focus stays on the button.
  - Up and Down move the active option; Home and End jump; typing moves to the first match.
  - The active option takes `.is-active`, and the button's `aria-activedescendant` names its id.
  - Enter or a click chooses and closes; Escape or a click outside closes without a change.
  - Set `aria-expanded` on the button as the list opens and closes, and position the list under it.

## Anatomy

- The trigger is the Select's well: 30px, `body` type, `sg-border-control` edge, the same drawn chevron. Open, its edge
  is `sg-accent-border`.
- The list is a Popover with a 4px inset. Options are `sg-size-control-md` tall, `sg-radius-md`; hover and the active
  option take `sg-state-hover-control`.
- The chosen option carries a check in `sg-accent-fg` at its end: the owner's hand.

## Do and don't

- Do keep options to one line of words; no descriptions.
- Don't use it for actions; that is a Menu.
