# AttentionCard

The yellow "needs you" card: the one tinted container in Signal. It shows what is waiting on the owner, how long it has
waited, what it needs, the command or question, and actions.

## When to use

- Only for something that needs the owner: an approval, a question, a job that stopped. It sits at the top of its list,
  under a `needs you · n` section head.

## What you provide

- `.sg-attn` on a focusable element (`tabindex="0"`, or an `a` or `button`), holding these parts in order:
  - `__head`: `__title` (sans sentence case), then `<em class="sg-attn__age">`, then `__status`: the glyph, the ask in a
    `<span>`, and `__meta` (who or what asks, such as `deploy · production`).
  - One of `__cmd` (a command, led by `<i class="sg-prompt">$</i>`), `__question` (in sans) or `__where` (where it
    stopped).
  - `__actions`: secondary actions as `.sg-btn--ghost` first, then one `.sg-btn--primary`, aligned to the end. A plain
    button's sunken fill reads as a hole on the tint.
- `.is-selected`, or `aria-selected="true"`, for the selected card.

## Anatomy

- Padding `sg-space-12` × `sg-space-14`, `sg-space-10` between its three groups (head, detail, actions), radius
  `sg-radius-lg`. The age sits on the title's baseline at its end.
- Fill `sg-status-wait-bg` and border `sg-status-wait-border`, over `sg-surface-raised`.
- Title type `title`. Meta type `meta` in `sg-text-subtle`. The status line is `control` in `sg-status-wait-fg` (8.0:1 Signal, 5.3:1 Fog on the tint). The age is `meta` in `sg-text-subtle`.
- The command is `code` in `sg-text-primary` on a `sg-surface-sunken` well, wrapping anywhere. The "$" is `sg-text-disabled`, the one place faint text is allowed.
- **Selected or focused:** the border is replaced by a 2px `sg-border-focus` ring (box-shadow).

## Do and don't

- Do name the ask in the status line: "waiting for approval", "asking a question".
- Don't put a plain or danger button on the tint; a ghost button carries a secondary action.
- Don't use the card, or its tint, for any other status.
