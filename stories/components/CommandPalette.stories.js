import readme from '../../docs/reference/components/CommandPalette/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { hostOf } from '../support/dom.js';
import { wirePalette } from '../support/palette.js';

export default {
  title: 'Components/Overlays/CommandPalette',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage flush frame frame--tall">
  <div class="sg-backdrop"></div>
  <div class="sg-palette" role="dialog" aria-label="Command palette">
    <div class="sg-palette__search"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><circle cx="5.2" cy="5.2" r="3.4" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M7.8 7.8 10.5 10.5" stroke="currentColor" stroke-width="1.3"/></svg><input class="sg-palette__input" type="text" value="dia" role="combobox" aria-label="Search" aria-expanded="true" aria-controls="ps-list" aria-activedescendant="ps-2" aria-autocomplete="list"></div>
    <ul class="sg-palette__list" id="ps-list" role="listbox" aria-label="Results">
      <li class="sg-palette__group" role="presentation">components</li>
      <li class="sg-palette__item" id="ps-1" role="option" aria-selected="false"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><rect x="1.5" y="2.5" width="9" height="7" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.1"/></svg><span class="sg-palette__title"><mark>Dia</mark>log</span><span class="sg-palette__meta">overlays</span></li>
      <li class="sg-palette__item is-active" id="ps-2" role="option" aria-selected="true"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><rect x="1.5" y="2.5" width="9" height="7" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.1"/></svg><span class="sg-palette__title"><mark>Dia</mark>log, centred</span><span class="sg-palette__meta">overlays</span></li>
      <li class="sg-palette__group" role="presentation">actions</li>
      <li class="sg-palette__item" id="ps-3" role="option" aria-selected="false"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M6.5 1 2.5 7h3l-1 4 4-6h-3Z" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/></svg><span class="sg-palette__title">Open a <mark>dia</mark>log</span><kbd>d</kbd></li>
      <li class="sg-palette__item" id="ps-4" role="option" aria-selected="false"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M4.5 1.5 3.5 10.5M8.5 1.5l-1 9M1.5 4h9M1.5 8h9" fill="none" stroke="currentColor" stroke-width="1.1"/></svg><span class="sg-palette__title">Go to <mark>dia</mark>logs</span><span class="sg-palette__meta">section</span><kbd>g</kbd></li>
    </ul>
    <div class="sg-palette__footer"><span><kbd>↑</kbd><kbd>↓</kbd>move</span><span><kbd>Enter</kbd>go</span><span><kbd>Esc</kbd>close</span></div>
  </div>
</div>
<div class="stage flush frame">
  <div class="sg-palette" role="dialog" aria-label="Command palette, no results" style="top: var(--sg-space-16)">
    <div class="sg-palette__search"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><circle cx="5.2" cy="5.2" r="3.4" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M7.8 7.8 10.5 10.5" stroke="currentColor" stroke-width="1.3"/></svg><input class="sg-palette__input" type="text" value="zzz" role="combobox" aria-label="Search" aria-expanded="false" aria-autocomplete="list"></div>
    <div class="sg-palette__empty">Nothing matches “zzz”. Try a component or a section.</div>
  </div>
</div>
`,
};

const toggleTheme = () => {
  const root = document.documentElement;
  root.setAttribute('data-theme', root.getAttribute('data-theme') === 'fog' ? 'signal' : 'fog');
};
const entries = [
  ...['Button', 'Dialog', 'Dialog, confirm', 'Listbox', 'Menu', 'Toast'].map((title) => ({ group: 'components', kind: 'component', title, meta: 'overlays' })),
  { group: 'actions', kind: 'action', title: 'Switch theme', key: 't', run: toggleTheme },
].map((entry) => ({ run: () => {}, ...entry }));

// Wired as an app would wire it: the opener, Ctrl+K and "/" open it; Escape gives focus back to the opener.
export const Interactive = {
  render: () =>
    hostOf(
      `
<div class="stage">
<button class="sg-btn sg-btn--ghost" id="palette-open" type="button" aria-keyshortcuts="Control+K /"><kbd>/</kbd>search</button>
</div>
<div class="sg-backdrop" id="palette-backdrop" hidden></div>
<div class="sg-palette" id="palette" role="dialog" aria-modal="true" aria-label="Search" hidden>
  <div class="sg-palette__search"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><circle cx="5.2" cy="5.2" r="3.4" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M7.8 7.8 10.5 10.5" stroke="currentColor" stroke-width="1.3"/></svg><input class="sg-palette__input" id="palette-input" type="text" placeholder="search components and actions" role="combobox" aria-label="Search" aria-expanded="true" aria-controls="palette-list" aria-autocomplete="list" autocomplete="off" spellcheck="false"></div>
  <ul class="sg-palette__list" id="palette-list" role="listbox" aria-label="Results"></ul>
  <div class="sg-palette__empty" id="palette-empty" hidden></div>
  <div class="sg-palette__footer"><span><kbd>↑</kbd><kbd>↓</kbd>move</span><span><kbd>Enter</kbd>go</span><span><kbd>Esc</kbd>close</span></div>
</div>
`,
      (host) => wirePalette(host, entries),
    ),
};
