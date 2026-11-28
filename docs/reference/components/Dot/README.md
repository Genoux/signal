# Dot

An 8px connection dot: connected, offline, connecting.

## When to use

- Beside a machine or host name, to say whether it is reachable.

## What you provide

- `<span class="sg-dot sg-dot--done" title="connected">`. Put the state in words nearby or in the accessible name; the dot is colour alone.

## Anatomy

- 8px (`sg-size-dot-lg`), `sg-radius-full`.
- `--done` is `sg-status-done-fg`, `--err` is `sg-status-err-fg`, `--pulse` fades over `sg-duration-pulse` while connecting. Reduced motion stops the pulse.

## Do and don't

- Do pair it with a word: "offline", "14 ms".
- Don't use it for anything but connection; statuses of work use StatusIcons.
