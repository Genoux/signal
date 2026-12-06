# TabStrip

Open documents as tabs, left to right, each closable, with what the bar says about all of them at its end.

## When to use

- Things the owner opened and may close: documents, terminals, files.
- Not for switching between a few fixed views of one pane; that is Tabs.

## What you provide

- `<nav class="sg-tabstrip" aria-label>` holding the tabs, an optional add button (`.sg-icon-btn`, 8px from the last tab, or from the start when there are none), then `__end`.
- Each tab is `<div class="sg-tabstrip__tab">` holding two buttons side by side, so neither nests in the other:
  `<button class="sg-tabstrip__open">` (a glyph, `__label`, a status glyph) and
  `<button class="sg-tabstrip__close" aria-label="Close …">`. `aria-current="page"` on the open tab's `__open`.
- These are open documents, not panels of one view, so they are navigation, not a `tablist`; that is Tabs.
- `.is-unread` on a tab that stopped on something the owner has not seen.
- `__end` holds `__meta` (where these documents live) and any ghost buttons, with `__count` for a count.

## Anatomy

- Bar `sg-size-tab-bar` tall above its `sg-border-subtle` bottom hairline, on `sg-surface-base`, so controls centre in
  an even space; tabs 2px apart, scrolling
  sideways without a scrollbar when they overflow.
- Tabs in `control` type, `sg-text-subtle`, at most 240px wide with the label ellipsised; hover is `sg-state-hover`.
- The open tab is ink on a `sg-state-hover` wash, its `sg-border-width-thick` underline across its full width, on the strip's hairline.
- The close button is a 24px target with a small cross, as far from the tab's end as from its top and bottom; its hover
  wash is drawn 2px inside, 7px clear of the tab's top and bottom. It shows on hover, on focus within, and on the open
  tab.

## Do and don't

- Do keep a tab's label to the document's own name.
- Don't colour a tab for its status; put the status glyph after its label.
