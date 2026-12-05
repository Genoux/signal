# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The owner, building their own apps: Overview first, then the other projects that
use it. Each app needs UI that looks and behaves the same as the others. Signal
is also the owner's portfolio piece, so its reference page and docs are read by
people who will never install it.

## Product Purpose

One token source and a small set of plain-CSS components for a calm instrument
panel: grey chrome, one loud colour for "needs you", every fact visible before
you act. Apps import the CSS or the tokens JSON. Success is that every app,
Overview first, renders from Signal alone, with only app-specific tokens in their
extensions.

## Positioning

Signal is built around one hierarchy of attention: only something waiting on
the owner gets the loud colour, and nothing else tints, pulses or moves for
attention. The first consumers supervise AI coding-agent sessions, but the
system stays domain-neutral: statuses (run, wait, done, err, idle) and the
"needs you" pattern are general, not agent-specific.

## Operating Context

- Consumers use different frameworks, so Signal ships plain CSS and DTCG JSON.
- Apps install it from a local path (`"@barrymind/signal": "file:../signal"`).
  The package name exists, but it is not published for other people.
- The Storybook (`npm run storybook`) is the live reference for every token and component.

## Capabilities and Constraints

- No framework, no JavaScript runtime, no dependencies.
- Tokens in `tokens/signal.tokens.json` are the single source; the CSS is
  generated and `scripts/check` fails on drift.
- No per-app styling in the core: app-specific tokens live in extensions
  (`--sg-<app>-*`), which must not redefine core names.
- Two themes: Signal (dark, default) and Fog (light). Fog is approved but unused: the owner's apps run dark, and the tests keep Fog working.
- Fonts are not bundled; apps load JetBrains Mono and Instrument Sans.
- Open: the command palette is not built.

## Brand Commitments

- The name is set in plain type, lowercase in mono (`signal`). There is no logo.
- Voice is plain, specific and short; the rules are in
  `docs/reference/README.md` (lowercase mono labels, sentence-case prose, no
  exclamation marks, "please", "oops", "successfully", "simply" or emoji).

## Evidence on Hand

- The Storybook and `.github/assets/screenshot.png` show the built components.
- `docs/reference/README.md` (principles, voice, tokens) and
  `docs/reference/gaps.md` (gaps and contrast checks).
- No outside users, testimonials or adoption figures exist.

## Product Principles

1. Quiet until needed: attention is reserved for what waits on the owner.
2. One source of truth: tokens drive everything, generated files never drift.
3. Framework-free: every consumer gets the same CSS, whatever it is built with.
4. Core stays general; app specifics live in extensions.
5. Stable from 1.0.0: class names, tokens and states are a public API. A
   breaking change waits for a major version and is listed in its release notes.

## Accessibility & Inclusion

WCAG 2.2 AA: 4.5:1 for text, 3:1 for UI edges and controls, visible
`:focus-visible` rings, and reduced motion honoured
(`prefers-reduced-motion` or `data-motion="reduce"`). Disabled text
(`sg-text-disabled`) is the documented exemption and never carries information.
Status is never colour alone: glyph, colour and word together.
