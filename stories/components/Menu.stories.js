import readme from '../../docs/reference/components/Menu/README.md?raw';
import { docsFrom } from '../support/docs.js';

export default {
  title: 'Components/Overlays/Menu',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage raised">
<div class="sg-popover sg-menu" role="menu" aria-label="Project">
  <button class="sg-menu__item" role="menuitem" type="button" aria-keyshortcuts="1"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6h7M6 2.5v7" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>new terminal<kbd>1</kbd></button>
  <button class="sg-menu__item" role="menuitem" type="button" aria-keyshortcuts="2"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 9.5 3 7.5 8 2.5 9.5 4 4.5 9Z" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>rename<kbd>2</kbd></button>
  <button class="sg-menu__item" role="menuitem" type="button" disabled><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M1.5 3h3.5l1 1.2h4.5v5.3h-9Z" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>show folder</button>
  <div class="sg-popover__rule" role="separator"></div>
  <button class="sg-menu__item sg-menu__item--danger" role="menuitem" type="button"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.3"/></svg>remove</button>
</div>
</div>
`,
};

const menuItems = [
  { label: 'new file', key: '1', glyph: '<path d="M2.5 6h7M6 2.5v7" fill="none" stroke="currentColor" stroke-width="1.3"/>' },
  { label: 'rename', key: '2', glyph: '<path d="M2.5 9.5 3 7.5 8 2.5 9.5 4 4.5 9Z" fill="none" stroke="currentColor" stroke-width="1.2"/>' },
  { label: 'show folder', glyph: '<path d="M1.5 3h3.5l1 1.2h4.5v5.3h-9Z" fill="none" stroke="currentColor" stroke-width="1.2"/>' },
];

export const Playground = {
  args: { keycaps: true, disabled: 'show folder', remove: true },
  argTypes: {
    keycaps: { description: 'Rows with a key end in its keycap, with `aria-keyshortcuts`.' },
    disabled: { control: 'inline-radio', options: ['none', ...menuItems.map(({ label }) => label)], description: 'A row that cannot run now.' },
    remove: { description: 'The destructive action, last, after a rule (`--danger`).' },
  },
  render: ({ keycaps, disabled, remove }) => `
<div class="stage raised">
<div class="sg-popover sg-menu" role="menu" aria-label="Actions">
  ${menuItems.map(({ label, key, glyph }) => `<button class="sg-menu__item" role="menuitem" type="button"${keycaps && key ? ` aria-keyshortcuts="${key}"` : ''}${label === disabled ? ' disabled' : ''}><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true">${glyph}</svg>${label}${keycaps && key ? `<kbd>${key}</kbd>` : ''}</button>`).join('\n  ')}
  ${remove ? `<div class="sg-popover__rule" role="separator"></div>
  <button class="sg-menu__item sg-menu__item--danger" role="menuitem" type="button"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.3"/></svg>remove</button>` : ''}
</div>
</div>
`,
};
