# Switch

A track and knob for a setting that is on or off and takes effect at once.

## When to use

- Settings that apply immediately: `live demo`, "Update automatically".

## What you provide

- A `<span class="sg-switch" aria-hidden="true">` inside the button that owns the state. On when the parent has `aria-pressed="true"` or `aria-checked="true"`, or the switch has `.is-on`.

## Anatomy

- Track `sg-size-switch-w` by `sg-size-switch-h`, knob `sg-size-switch-knob`, `sg-radius-full`.
- On fills the track with `sg-accent-border`. The knob slides over `sg-duration-base`.

## Do and don't

- Do label the owning button with the setting's name, not with "on" or "off".
- Don't use a switch for a choice that needs a save button; use Radio in a form.
