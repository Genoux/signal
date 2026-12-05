# Signal

Signal is the design system for Overview and the owner's other apps: design tokens, the CSS
generated from them, and a small set of plain-CSS components. It has no
framework and no dependencies.

![Signal's Storybook open on its introduction](.github/assets/screenshot.png)

Run `npm run storybook` to browse every token and component, with controls for
each one and a toolbar that switches themes.

## Use

Add it from a local path, `"@barrymind/signal": "file:../signal"`, then import
the CSS:

```js
import '@barrymind/signal/signal.css';
import '@barrymind/signal/components.css';
```

Signal doesn't ship fonts. Load JetBrains Mono and Instrument Sans yourself.

The principles and the full component list are in [docs/](docs/).

## Develop

```sh
npm run build                    # regenerate the CSS from the tokens
scripts/test                     # screenshots and accessibility, in Docker when available
scripts/test --update-snapshots  # after an intended visual change
scripts/check                    # everything CI runs
```
