# SectionHead

An uppercase 11px mono list head that always carries the list's count ("needs you · 2").

## When to use

- At the head of every list group in the rail, in attention order: needs you, failed, running, done, then asleep.

## What you provide

- A `<div class="sg-section-head">` holding a `<span>` with the group's word and its count, joined by a middle dot.
- `<span class="sg-section-head__count">` for the count, in ink.
- Optionally a trailing `.sg-icon-btn` ("add project"), which sits at the far end.
- `--side` in a sidebar: one 28px row with `sg-space-6` below it, so it sits like a nav row.

## Anatomy

- Type `section` (11px mono, uppercase, +0.06em via `--sg-type-section-tracking`). Colour `sg-text-subtle`.
- Margin `sg-space-16` `sg-space-10` `sg-space-8`. `--side`: `sg-size-control-md` tall, no margin above,
  `sg-space-8` at the start.
- A trailing icon button is `sg-size-control-xs` (22px), as far from the head's end as from its top and bottom.

## Do and don't

- Do always show the count, even when it is 1.
- Don't colour a section head by its status; the rows' glyphs carry the colour.
