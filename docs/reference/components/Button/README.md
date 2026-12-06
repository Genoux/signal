# Button

The 26px keycapped button: quiet by default, one primary per container, and a borderless ghost for the title bar.

## When to use

- `.sg-btn` for any action. When the action has a shortcut, lead with a `<kbd>` that shows it.
- `.sg-btn--primary` for the one action the container is for ("open in editor"). Use at most one per card or view.
- `.sg-btn--ghost` for the borderless title-bar button.
- `.sg-btn--danger` for the action of a confirm dialog that destroys something ("remove project"), beside a plain cancel. Never in a list or a toolbar.

## What you provide

- A `<button type="button" class="sg-btn">`, with an optional leading `<kbd>` and a lowercase mono label.
- `disabled`, or `aria-disabled="true"`, for the disabled state.
- No icons in place of words.

## Anatomy

- Height `sg-size-button` (26px). Radius `sg-radius-md`. Type `control`. Label `sg-text-primary`.
- Fill `sg-surface-sunken` with a `sg-border-default` hairline.
- Side padding is `sg-space-4` then `sg-space-8` with a keycap, and `sg-space-8` on both sides without one. The label is centred by the shared mono centring rule (`sg-font-optical-offset-mono`); the keycap stays on the box's centre. The keycap-to-label gap is 7px (`sg-space-6` + `sg-border-width-hairline`).
- **Hover:** the border goes to `sg-border-strong` over `sg-duration-fast`.
- **Primary:** `sg-accent-bg` fill and `sg-accent-border`. Hover goes to `sg-accent-bg-hover`, pressed to `sg-accent-bg-pressed`.
- **Danger:** `sg-status-err-fg` label on `sg-status-err-bg` with a `sg-status-err-border` hairline. Hover takes the border to `sg-status-err-fg`.
- **Ghost:** the button's height (`sg-size-button`, so it lines up beside any other button), `sg-space-6` gap, `sg-text-secondary`, no fill or border. On hover it goes to `sg-text-primary` on `sg-state-hover-control`.
- **Disabled:** `sg-text-disabled` label and `sg-border-subtle` border.
- **Focus:** the global 2px `sg-border-focus` outline at a 1px offset.

## Do and don't

- Do use a verb first and keep it lowercase: `retry`, `locate`, `open in editor`.
- Don't put two primaries in one container, and don't add a shadow or lift.
- `sg-border-default` is under 3:1 against the surfaces. The sunken fill and the keycap carry the button's shape, so keep them.
