# Gaps and open decisions

Read this before relying on Fog or on anything marked pending.

## Gaps

- **Fog is approved but unused.** The owner approved it on 2026-11-28, with green **#016D52** (`sg-base-green`, so `sg-status-done-fg` and `sg-diff-add-fg`) and yellow **#944D01** (`sg-base-yellow`, so `sg-status-wait-fg` and the count badge). No app uses it yet; it stays because the tests keep it working (screenshots and axe in both themes). In Fog, `sg-text-subtle` equals `sg-text-secondary` (#5B5E62).
- **Fog alphas were derived from Overview's** (accent hover 20%, accent border 60%, status tint 6%, label scrim 86%). axe checks their text contrast in Fog on every run.
- **Fog has no tooltip or toast shadow.** Both use Fog's popover shadow.
- **The Overview extension is dark only.** Overview has no Fog map, so every `sg-overview-*` colour shows its Signal value in Fog. The map-label and callout specimens sit on `sg-surface-sunken` in Fog.
- **The callout border is a recipe, not a token.** It is the status colour at 70%, via `color-mix()` in the component CSS. Overview also uses 45% for the edge marker and 60% for the leader line. These alphas are in `sg-overview-opacity-*`, not core colours.
- **The focus-ring radius is not applied globally.** DESIGN.md records a 3px focus-ring radius, which the prototype applied to every focused element. That would reshape the components, so the focus ring follows each element's own radius.
- **The segmented group has no selected-cell state.** Overview's zoom group only shows a value. A selected state was not invented.
- **Components that are not in core:**
  - Overview-only, kept in Overview: edge marker, minimap, readout, brief item, live-demo switch, map HUD. Their tokens are in the Overview extension where they exist.
  - The command palette is not built. Its size, shadow and z tokens exist ahead of the component.
- **The running glyph animates.** Overview lights the six dots in turn over 1200ms (`.sg-icon.sg-tone-run`), static under reduced motion.
- **Fonts are not bundled.** Apps load JetBrains Mono and Instrument Sans themselves.

## Contrast (0.1.1)

Fixed on 2026-11-05:
- **Diff tints** went down from 10% and 24% to 6% (`-bg`) and 12% (`-emph`). Diff text and the gutter now reach at least 4.5:1 on every diff tint in both themes.
- **`sg-border-control`** is new. It is an alias of `sg-border-strong` at 3.4 to 3.9:1 and outlines inputs (`.sg-input`) and any control identified only by its edge. `sg-border-default` stays on buttons, whose label identifies them.

Still under the floor, by design:

| Pair | Signal | Fog | Why it stays |
|---|---|---|---|
| `sg-text-disabled` on any surface | 2.9 to 3.6:1 | 2.5 to 3.1:1 | WCAG exempts disabled controls. Never use it for text people need to read. |

