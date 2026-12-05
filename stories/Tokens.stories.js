import manifest from './manifest.json';
import { escapeHtml as escape } from './support/dom.js';

export default { title: 'Tokens', parameters: { layout: 'padded' } };

const valueOf = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const lastSegment = (path) => path.split('.').pop();
const groupBy = (items, keyOf) =>
  items.reduce((groups, item) => groups.set(keyOf(item), [...(groups.get(keyOf(item)) ?? []), item]), new Map());
const head = (label, count) =>
  `<div class="sg-section-head"><span>${escape(label)}</span><span class="sg-section-head__count">${count}</span></div>`;
const page = (body) => `<div class="tokens">${body}</div>`;

export const Colour = {
  render: () =>
    page(
      [...groupBy(manifest.colors, (token) => token.group)]
        .map(([group, tokens]) =>
          head(group, tokens.length) +
          `<div class="tokens__swatches">${tokens
            .map(
              (token) => `<div class="tokens__swatch" title="${escape(`${token.path}\n${token.desc}`)}">
                <i style="background: var(${token.name})"></i>
                <b>${escape(token.name)}</b>
                <span>${escape(valueOf(token.name))}${token.alias ? ` · ${escape(token.alias.replace(/^color\./, ''))}` : ''}</span>
              </div>`,
            )
            .join('')}</div>`,
        )
        .join(''),
    ),
};

const sample = (token) => (token.spec.startsWith('mono') ? 'assistant · laptop:atlas · 18m' : 'Fix sync conflict on reconnect');

export const Type = {
  render: () =>
    page(
      head('type roles', manifest.type.length) +
        manifest.type
          .map((token) => {
            const style = [
              `font: var(${token.name})`,
              token.upper && `text-transform: uppercase; letter-spacing: var(${token.name}-tracking)`,
              token.tnum && 'font-variant-numeric: tabular-nums',
            ].filter(Boolean);
            return `<div class="tokens__row">
              <div><b>${escape(lastSegment(token.path))}</b><span>${escape(token.spec)}</span><span>${escape(token.name)}</span></div>
              <div style="${style.join('; ')}">${escape(sample(token))}</div>
            </div>`;
          })
          .join(''),
    ),
};

const scale = (tokens, label, draw) =>
  head(label, tokens.length) +
  tokens
    .map(
      (token) => `<div class="tokens__row" title="${escape(token.desc)}">
        <div><b>${escape(token.name)}</b><span>${escape(valueOf(token.name))}</span></div>
        <div>${draw(token)}</div>
      </div>`,
    )
    .join('');

export const Space = {
  render: () => page(scale(manifest.space, 'space', (token) => `<i class="tokens__bar" style="width: var(${token.name})"></i>`)),
};

export const Size = {
  render: () => page(scale(manifest.size, 'size', (token) => `<i class="tokens__bar" style="width: var(${token.name})"></i>`)),
};

export const Radius = {
  render: () => page(scale(manifest.radius, 'radius', (token) => `<i class="tokens__box" style="border-radius: var(${token.name})"></i>`)),
};

export const Shadow = {
  render: () => page(scale(manifest.shadow, 'shadow', (token) => `<i class="tokens__box" style="box-shadow: var(${token.name})"></i>`)),
};

export const Motion = {
  render: () => page(scale(manifest.duration, 'duration and easing', (token) => escape(token.desc))),
};

const ansiNames = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];
const ansi = (name) => `--sg-terminal-${name}`;

export const Terminal = {
  render: () =>
    page(
      [
        ['colours', ansiNames],
        ['bright', ansiNames.map((name) => `bright-${name}`)],
      ]
        .map(
          ([label, names]) =>
            head(label, names.length) +
            `<div class="tokens__swatches">${names
              .map(
                (name) => `<div class="tokens__swatch">
                <i style="background: var(${ansi(name)})"></i>
                <b>${ansi(name)}</b>
                <span>${escape(valueOf(ansi(name)))}</span>
              </div>`,
              )
              .join('')}</div>`,
        )
        .join('') +
        head('sample', 5) +
        `<pre class="tokens__terminal"><span style="color: var(${ansi('bright-black')})">$</span> pnpm test
<span style="color: var(${ansi('green')})">PASS</span> 41 tests <span style="color: var(${ansi('bright-black')})">· 2.3s</span>
<span style="color: var(${ansi('red')})">FAIL</span> 1 test <span style="color: var(${ansi('bright-black')})">in</span> <span style="color: var(${ansi('cyan')})">src/timeline.spec.ts</span>
<span style="color: var(${ansi('yellow')})">warn</span> <span style="color: var(${ansi('bright-black')})">deprecated option</span> <span style="color: var(${ansi('magenta')})">--legacy</span>
<span style="color: var(${ansi('blue')})">info</span> watching <span style="color: var(${ansi('bright-white')})">47 files</span></pre>`,
    ),
};
