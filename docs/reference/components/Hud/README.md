# Hud

Controls floating over a canvas (a map, a board): a floating surface, and slots that pin it to the canvas's corners,
its top centre or its bottom centre.

## When to use

- Anything that floats over a canvas and stays put while the canvas moves: a back button, a title, zoom controls, a
  minimap, an Activity, a floating Banner.

## What you provide

- A positioned canvas (`position: relative` or `absolute`), holding `<div class="sg-hud-slot sg-hud-slot--top-start">`
  and its siblings: `--top-start`, `--top-center`, `--top-end`, `--bottom-start`, `--bottom-center`, `--bottom-end`.
  A slot lays its children in a row, `sg-space-8` apart; an empty slot takes no room.
- `.sg-hud` on each floating thing: a button, a segmented group, an Activity.

## Anatomy

- `.sg-hud` is `sg-surface-overlay`, hairline `sg-border-default`, `sg-radius-lg`, `sg-shadow-popover`.
- Corners and the top centre sit `sg-size-inset-hud` (12px) from the canvas's edges. The bottom centre sits
  `sg-size-inset-dock` (20px) up, where a banner or a toast floats: at 12px it looked crowded.
- Centred slots are centred by margins, never by `translate(-50%)`, which lands on a half pixel and blurs text in
  WebKitGTK.

## Do and don't

- Do put the canvas's own controls in the corners and messages at the bottom centre.
- Don't let a centred slot run under a corner's controls: narrow it with `max-width` when both are full.
