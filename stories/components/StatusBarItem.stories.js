import readme from '../../docs/reference/components/StatusBarItem/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';
import { statusShapes } from '../support/glyphs.js';

export default {
  title: 'Components/Status/StatusBarItem',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage flush col">
  <footer class="sg-statusbar" style="border-top: 0">
    <button class="sg-status-item sg-status-item--brand" type="button">signal</button>
    <button class="sg-status-item sg-status-item--wait" type="button"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg>2 waiting</button>
    <button class="sg-status-item" type="button" aria-expanded="true"><svg class="sg-icon sg-tone-run" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g></svg>4 running</button>
    <button class="sg-status-item sg-status-item--done" type="button"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.2 6.4 4.8 9 9.8 3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>2 done</button>
    <button class="sg-status-item sg-status-item--err" type="button"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.5"/></svg>1 failed</button>
    <span class="sg-statusbar__spacer"></span>
    <button class="sg-status-item sg-status-host" type="button">laptop</button>
    <button class="sg-status-item sg-status-host" type="button">workstation 14 ms</button>
  </footer>
  <footer class="sg-statusbar">
    <button class="sg-status-item sg-status-item--brand" type="button">signal</button>
    <button class="sg-status-item sg-status-item--idle" type="button"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3.6" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>1 asleep</button>
    <span class="sg-statusbar__keys">tab next waiting · enter open · t theme</span>
    <button class="sg-status-item sg-status-host" type="button">laptop</button>
  </footer>
</div>
`,
};


const itemClasses = (kind) =>
  classNames(
    'sg-status-item',
    kind === 'brand' && 'sg-status-item--brand',
    kind === 'host' && 'sg-status-host',
    ['wait', 'done', 'err', 'idle'].includes(kind) && `sg-status-item--${kind}`,
  );

const itemGlyph = (kind) =>
  kind in statusShapes && kind !== 'you' ? `<svg class="${classNames('sg-icon', kind === 'run' && 'sg-tone-run')}" viewBox="0 0 12 12" aria-hidden="true">${statusShapes[kind]}</svg>` : '';

export const Playground = {
  args: { kind: 'wait', label: '2 waiting', expanded: false, keys: 'tab next waiting · enter open' },
  argTypes: {
    kind: { control: 'inline-radio', options: ['brand', 'run', 'wait', 'done', 'err', 'idle', 'host'], description: 'The app name, a status count, or a connected host.' },
    label: { control: 'text', description: 'A count with its word, the app name, or a host.' },
    expanded: { description: 'The item’s panel is open.' },
    keys: { control: 'text', description: 'Key hints centred in the bar; empty for none.' },
  },
  render: ({ kind, label, expanded, keys }) => `
<div class="stage flush col">
  <footer class="sg-statusbar" style="border-top: 0">
    <button class="${itemClasses(kind)}" type="button"${expanded ? ' aria-expanded="true"' : ''}>${itemGlyph(kind)}${escapeHtml(label)}</button>
    ${keys ? `<span class="sg-statusbar__keys">${escapeHtml(keys)}</span>` : ''}
  </footer>
</div>
`,
};
