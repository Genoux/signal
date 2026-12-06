# AGENTS.md

Why signal is built the way it is. The shared rules (git, commits, releases,
local-only demos) are the owner's global standards and are not repeated here.

Read `PRODUCT.md` first.

## Stack

- Plain CSS custom properties generated from DTCG JSON tokens by a single Node
  script (`scripts/build.mjs`), no dependencies. Why: consumers may use different
  frameworks, so the system cannot depend on one.
- Node >= 18 (`engines`); CI uses the latest LTS.
- Dev-only tools: Playwright (screenshots and axe), stylelint. Fonts come from
  `@fontsource` in tests so renders never depend on Google Fonts or the network.
  None of them ship in the package.
- Storybook 11 (`@storybook/html-vite`, dev only): the component browser. It needs Node 22.12 or newer to run; the
  package itself still has no runtime and keeps `engines` for consumers.

## Layout

- `tokens/signal.tokens.json` — the single token source (DTCG).
- `tokens/extensions/` and `css/extensions/` — per-app extensions, tokens only.
- `css/signal.css`: the block between the `@sg-tokens` markers is generated, the base styles are hand-written. `css/components.css` holds the plain-CSS components.
- `scripts/build.mjs` — generates `css/signal.css`, the extension CSS and `stories/manifest.json` (the token
  tables the Tokens stories read). `--check` fails when a generated file drifts from the tokens, or when a component
  README in `docs/reference/components/` has no story importing it.
- `docs/reference/` — token reference and known gaps.
- `tests/` — Playwright suite over the built Storybook (`storybook-static/`, served by `tests/support/serve.mjs`):
  one screenshot per story per theme (`tests/__screenshots__/`), an axe WCAG 2.2 AA scan per story and theme, label
  and glyph centring (`alignment.spec.mjs`), and coverage (`coverage.spec.mjs`): every `.sg-*` class and `.is-*` state
  in `css/components.css` must appear in some story, or no other test sees it. A new component or state therefore
  ships with its story.
- `scripts/test` — runs the suite on Ubuntu 24.04: the CI runner, or locally the matching
  `mcr.microsoft.com/playwright` image. Without docker it runs every other suite and prints
  `SKIPPED` for the screenshots. Pass `--update-snapshots` after an intended visual change.
- stylelint is pinned to 17: 18 requires Node 22.22.2, newer than the owner's machine
  (22.22.1 on 2026-11-28).
- `stylelint.config.mjs` — correctness rules plus "every value is a token": no hex, colour
  functions or `px` in `css/components.css` or the stories' CSS.
- `.storybook/` and `stories/` — the Storybook (`npm run storybook`, port 6006), the only reference page. It loads the
  real CSS and fonts, and a toolbar switches Signal and Fog. Each component has `stories/components/<Name>.stories.js`:
  `Examples` (the specimen the tests measure) and `Playground` (controls over its modifiers, states and copy), with its
  README as the docs page. `Showcase.stories.js` holds the hero and principles that `Introduction.mdx` embeds;
  `stories/support/` wires the listbox and palette the way an app would. `.storybook/theme.js` builds Storybook's
  chrome from the dark token values.
- `scripts/check` — runs `npm run check`: token drift, lint, the Storybook build, tests. CI runs exactly this.

## Releases

Releases follow the global standards: bump `package.json`, merge, then tag `vX.Y.Z`. Apps vendor Signal and detect a release by its tag, so after
tagging, create an "Update to Signal X.Y.Z" work item in each consuming app's Plane project (projexsnap, Overview)
with the release link and the changes that concern it (a local rule a new component replaces). Each app pulls the
update itself (`scripts/sync-signal.sh`), checks its screens and commits.

## Decisions

- 2026-11-07: adopted jb-toolkit (retired 2026-12-05 for the global standards). `scripts/check` delegates to the existing
  `check` script, which verifies generated files match the tokens; there is no
  formatter, linter or test suite in the project yet.
- 2026-11-28: added screenshot, axe and stylelint checks, because component glitches
  (1px label offsets, misalignment) only surfaced inside consuming apps. Screenshots compare
  with zero tolerance: a 1px shift of the button label changed 399 pixels and failed, and
  20 repeated runs on unchanged CSS all passed. Baselines must be recorded on Ubuntu 24.04
  (`scripts/test`), since font rasterisation differs between distributions.
- 2026-11-28: one centring rule for every fixed-height mono control (top of
  `css/components.css`, token `font.opticalOffset.mono` = 0.02em). Labels are lowercase, so the
  rule centres the x-height. Centring the cap band (0.1em), tried first, put labels 0.6 to 1px
  low; the owner saw it in callouts, chips and the edge marker. Keycaps move with their label so
  both share a baseline (within 0.2px). `text-box-trim` was rejected: no effect on flex
  containers in Chromium, and Overview runs on WebKitGTK. `tests/alignment.spec.mjs` fails a
  label's x-height, a glyph, or a keycap baseline more than 0.5px off; a new mono control joins
  its list and the rule's selector, and sets only inline padding.
- 2026-11-28: a box at a control's start or end (glyph, keycap, badge, switch) sits the same
  distance from that edge as from the top and bottom (`tests/inset.spec.mjs`, 0.5px). Measured
  before: keycaps 2.7/2.3 top/bottom and 4 at the side, chip glyphs 6/6 and 7, status glyphs
  5/5 and 7, the ghost switch 6/6 and 8, and the icon button 28 wide by 24 tall. Keycaps in a
  button stretch to its height minus a 3px margin, so the inset holds at every button size.
- 2026-11-28: one motion vocabulary. Before, ~20 transitions used token durations but the
  browser's default curve, and inputs, tab underlines, menu and listbox rows, table rows and
  every overlay snapped. Now: colour on `duration.fast`, state on `duration.base`, overlay
  entrance (fade, 2px drop) on `duration.base` or `duration.slow` for dialogs, all on
  `easing.standard`; overlays leave at once. Entrances use `@starting-style` and the
  `translate` property, so no script and no clash with an app's positioning transform.
  stylelint refuses `ms`/`s`, `transition: all` and keyword curves; `tests/motion.spec.mjs`
  checks the curve on every transition, the listbox entrance timing, and reduced motion.
- 2026-11-28: `index.html` is also the public face (owner's portfolio): a hero with a live
  rail, three principles, then the specimens grouped by purpose (actions, inputs, lists,
  status, overlays, map) and the token tables last. Specimen markup and header names are
  unchanged, so screenshot names hold; the harness un-sticks `.ref-bar` and `.jump` so they
  never paint over a tall specimen. Moving content above a specimen shifts its sub-pixel
  position and re-rasterises its text, so such a change re-records the baselines.
- 2026-11-28: `.sg-palette`, the command palette, absorbs Overview's app-local finder (raw px,
  its own shadow and keycap). It is CSS only, like the listbox; `index.html` wires it (Ctrl+K
  or `/`) the way an app would, and `tests/palette.spec.mjs` pins that contract. Overview can
  move `finder.js` onto it.
- 2026-11-29: terminal extension (`--sg-terminal-*`, the 16 ANSI colours), so terminal views
  such as Overview's xterm.js take every colour from Signal. Its Fog white and bright white
  were light and measured 1.16:1 on Fog's surface; they are now the secondary text grey and ink,
  as light terminal themes do, and every sample colour clears 4.5:1 in both themes.
- 2026-11-29: a menu row can end in its keycap, as Overview's "+" menu does with 1 to 9. It stretches like the
  button's, 3px from the row's top, bottom and end. Menu rows joined `tests/inset.spec.mjs`, which moved the leading
  glyph from 8px to 7px from the start: it was 7px from the top and bottom.
- 2026-11-29: `.sg-nav`, the sidebar's navigation, absorbs Overview's app-local sidebar and settings section list
  (raw px rows, its own unread dot). The fold is a 24px target: axe's target-size rule failed the 16px one. The current
  row is `aria-current` only, so the coverage test has no second, unused way to say it.
- 2026-11-29: `.sg-tabstrip`, closable tabs for open documents, absorbs Overview's app-local project tabs. A tab is
  an open button beside a close button: a close button inside `role="tab"` failed axe's nested-interactive rule, and a
  tablist may not hold buttons, so the strip is navigation with `aria-current`, and Tabs keeps the tablist.
- 2026-11-29: `.sg-popover--panel`, its `__section`s and `size.panelW` (400px) absorb Overview's floating tasks panel (its own
  shadow, raw px). A popover stops at `size.popoverMaxW` (320px), too narrow for a summary and a journey, and widening
  it from the app would override Signal.
- 2026-11-29: eight Overview layout widths join the extension (`layout.searchW` … `layout.renameW`), so the app's own
  layout reads tokens only; core has no such sizes, and borrowing one (a dialog width for the search button) would tie
  unrelated things together.
- 2026-11-29: `.sg-input--mono` for machine text in a field (Overview's model id and endpoint), in the palette field's
  `terminal` type; Overview had restyled `.sg-input` from its own CSS to get it.
- 2026-11-29: screenshots also compare colour with zero tolerance (`threshold: 0`). Playwright's default 0.2 hid
  any pixel whose colour moved less than that, which is every Signal wash: a nav list's current row moved 20px and the
  suite passed. Eight baselines carried single-pixel drift from earlier changes and were re-recorded; three runs in a
  row then passed.
- 2026-11-29: a nav list's children are no longer indented: their glyph sits under the parent's fold, the unread dot
  moves to the row's start gutter (the owner's call: the indent read as stray space), and a pressed row takes
  `sg-state-pressed`.
- 2026-11-29: the open tab in a tab strip takes a `sg-state-hover` wash and an underline across its full width, so
  it reads as active at a glance (the owner's call); the strip keeps its full-width hairline.
- 2026-11-29: `.sg-nav__group` wraps a parent row and its children in a faint raised panel, so each folder in a
  sidebar reads as its own section, and the fold takes the icon button's hover (the owner's call from Overview).
  Children step back in like a folder tree, glyph under the parent's label: flush, they read as one line down the
  left (the owner's call, reversing #22's flush children).
- 2026-11-29: a tab strip is `sg-size-tab-bar` tall above its hairline, so its controls centre in an even space: the
  owner saw Overview's tasks button sit 11px from the top and 12px from the hairline at 1x; now 12 and 12. Its close
  button keeps its 24px target but draws a 20px hover wash, 7px clear of the tab's top and bottom (was 4.5 and 3.5).
  On the open tab the underline takes the bottom row, which leaves an odd 13px, so it reads 7 and 6 there.
- 2026-11-29: a nav row with no children keeps its fold, closed and still, instead of hiding it: hidden, that row's
  label looked out of line with its neighbours (the owner's call).
- 2026-12-05: floats over a canvas shared `.sg-hud` and `.sg-hud-slot`; removed 2026-12-06 (below).
- 2026-12-05: a banner's tones set `--sg-banner-fill`, `-edge` and `-glyph` instead of the background, so
  `.sg-banner--float` lays the 6% tint over the overlay surface; a translucent fill let the canvas show through. The
  inline banners rendered pixel-identical after the change. The end inset equals the start without an action (the
  owner saw 8px against 16px in projexsnap); `tests/inset.spec.mjs` checks the action's inset on floating banners only,
  since a wrapped inline banner centres its action in a taller box.
- 2026-12-05: `.sg-activity` shows long background work (projexsnap's indexing and shoot progress); the owner judged a
  banner wrong for running work. Flat by default, `.sg-hud` floats it; `__now` is not a live region, so a file path
  changing every second never floods a screen reader.
- 2026-12-05: Storybook replaces `index.html` as the only reference page (the owner's call), dev only, so the
  no-dependency package is unchanged. The stories are the source: two copies of every example (page and stories)
  would drift, as the generated card previews once did, so the page, its `data-doc` cards and `bundle.css` are gone
  and the whole suite runs on the built Storybook. Each component gains a `Playground` story with controls.
- 2026-12-06: Signal holds primitives any app needs, and apps keep their own compositions (the owner's call: the system
  read as built around Overview). `.sg-hud`, `.sg-hud-slot`, `size.insetHud`/`insetDock`, `.sg-minimap` and
  `.sg-edge-marker` left; Overview and projexsnap keep those few rules locally, from Signal's tokens. A composition
  joins Signal once three unrelated apps need it. Activity floats with `--float`, as Banner does. Examples use neutral
  copy (approvals, imports, backups), never agent sessions.
- 2026-12-06: a tooltip is one short line on `surface.tooltip`, the lightest surface, with an arrow (`data-side`, shared
  with the popover); the owner saw the old one as a floating card. A lighter `surface.overlay` for every float was tried
  and dropped: the danger button measured 4.24:1 and a palette row's meta 4.46:1 on it. A component's docs page leads
  with its example, the README after it.
- 2026-12-06: Card and AttentionCard read in three groups: a head (title, the age or meta on its baseline at the end),
  the detail, then actions aligned to the end, primary last. Before, the age floated on the status line and the actions
  hung under the body. Keycaps stay an option on buttons and menu rows, out of most examples.
- 2026-12-06: the attention card keeps its amber tint, and its secondary actions are ghost buttons: a plain button's
  sunken fill read as a dark hole on the tint. Chosen by the owner from four rendered options (a neutral card with an
  amber edge, the tint with ghost secondaries, a compact card that expands, a tinted head only).
- 2026-12-06: a ghost button is the button's height (26px), not 24px: beside a primary its label sat 1px higher. A
  variant changes looks, never size; edge insets read `--sg-btn-h` and `--sg-btn-edge`, so they hold at every size.
