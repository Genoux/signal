# OverviewHUD

Overview's map overlays: the minimap and the edge markers. Dark only.

## When to use

- Over Overview's map. Other apps leave these classes out.

## What you provide

- `.sg-minimap` with `__head` and a canvas the app draws; `.sg-edge-marker` (`--err` for failures) placed by the app at the stage edge.
- Load `extensions/overview.css`.

## Anatomy

- Sizes and colours come from `--sg-overview-*` tokens. The extension has no Fog values, so these always render in Signal.

## Do and don't

- Do keep the edge marker's words under 20 characters.
- Don't use these outside the map.
