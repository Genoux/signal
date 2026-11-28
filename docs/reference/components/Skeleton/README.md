# Skeleton

Still grey bars that hold a layout's place while it loads.

## When to use

- A list or panel whose shape is known before its data arrives.

## What you provide

- A container with `aria-busy="true"` and a `.sg-visually-hidden` `role="status"` message, then `aria-hidden` bars: `<span class="sg-skeleton">`. Set `--sg-skeleton-w` for a line's width; `--block` for a row-sized block.

## Anatomy

- A line is the body size tall and takes the body's line spacing, so text replaces it without a jump. Fill `sg-state-hover-control`, `sg-radius-sm`.
- No shimmer: nothing pulses for attention, and loading is not a status.

## Do and don't

- Do match the shape of what will load.
- Don't keep a skeleton for an error; show what went wrong.
