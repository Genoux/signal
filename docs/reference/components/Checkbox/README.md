# Checkbox

The 16px box that marks a task done.

## When to use

- Ticking a task in a task row. For a form choice between options, use Radio.

## What you provide

- A `<span class="sg-checkbox">` holding the check SVG, inside the control that owns the state. Checked when it has `.is-checked`, when its parent has `aria-checked="true"`, or inside an `.is-done` row.

## Anatomy

- 16px (`sg-size-icon-lg`), `sg-radius-box`, a 1.5px `sg-border-strong` edge.
- Checked: `sg-accent-solid` fill with the check in `sg-text-on-accent`.

## Do and don't

- Do put the state on the control the person activates, so assistive technology reads it.
- Don't use it alone as a form input; it is drawn, not a native control.
