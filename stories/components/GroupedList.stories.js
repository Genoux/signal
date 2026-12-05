import readme from '../../docs/reference/components/GroupedList/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';
import { statusGlyph } from '../support/glyphs.js';

export default {
  title: 'Components/Navigation/GroupedList',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage col rail">
<div class="sg-group sg-group--wait">
  <div class="sg-group__head">
    <button class="sg-group__toggle" type="button" aria-expanded="true"><svg class="sg-icon sg-tone-wait" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg><span>needs you</span><span class="sg-group__count">2</span></button>
    <button class="sg-group__action" type="button">close all</button>
    <svg class="sg-group__chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>
  </div>
  <div class="sg-group__body">
    <div class="sg-row is-open" tabindex="0">
      <svg class="sg-icon sg-tone-wait" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg>
      <span class="sg-row__title">Fix sync conflict on reconnect</span>
      <span class="sg-row__age"><span class="sg-row__age-value">18m</span><button class="sg-icon-btn sg-icon-btn--bordered sg-row__reveal" type="button" aria-label="Go to session"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button></span>
      <span class="sg-row__summary"><b>needs</b>approval to run pnpm db:migrate</span>
      <div class="sg-row__details">
        <div class="sg-detail"><span class="sg-detail__label">where</span><span>laptop · atlas</span></div>
        <div class="sg-detail"><span class="sg-detail__label">folder</span><button class="sg-link" type="button">~/code/atlas</button></div>
        <div class="sg-row__actions"><button class="sg-btn sg-btn--primary" type="button"><kbd>Enter</kbd>open in editor</button></div>
      </div>
    </div>
    <div class="sg-row is-hovered" tabindex="0">
      <svg class="sg-icon sg-tone-wait" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg>
      <span class="sg-row__title">Pick the app shell</span>
      <span class="sg-row__age"><span class="sg-row__age-value">4m</span><button class="sg-icon-btn sg-icon-btn--bordered sg-row__reveal" type="button" aria-label="Go to session"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button></span>
      <span class="sg-row__meta">assistant · workstation:notes</span>
    </div>
  </div>
</div>
</div>
`,
};

// A group of running rows: a summary, a blocked row and an opened row with its children.
export const Running = {
  render: () => `
<div class="stage col rail">
<div class="sg-group">
  <div class="sg-group__head">
    <button class="sg-group__toggle" type="button" aria-expanded="true"><svg class="sg-icon sg-tone-run" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g></svg><span>running</span><span class="sg-group__count">3</span></button>
    <svg class="sg-group__chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>
  </div>
  <div class="sg-group__body">
    <div class="sg-row" tabindex="0">
      <svg class="sg-icon sg-tone-run" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g></svg>
      <span class="sg-row__title">Rewrite suggestion ranking</span><span class="sg-row__age">12m</span>
      <div class="sg-summary">
        <div class="sg-summary__line is-need"><b>needs</b>nothing yet</div>
        <div class="sg-summary__line"><b>doing</b>4 of 7 call sites moved to rank()</div>
      </div>
    </div>
    <div class="sg-row sg-row--blocked" tabindex="0">
      <svg class="sg-icon sg-tone-run" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g></svg>
      <span class="sg-row__title">Seed the staging database</span><span class="sg-row__age">7m</span>
      <span class="sg-row__summary"><b>blocked</b>waits for the migration to be approved</span>
    </div>
    <div class="sg-row is-open" tabindex="0">
      <svg class="sg-icon sg-tone-run" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g></svg>
      <span class="sg-row__title">notes</span><span class="sg-row__age">25m</span>
      <span class="sg-row__meta">workstation · 2 sessions</span>
      <div class="sg-row__children">
        <div class="sg-row" tabindex="0">
          <svg class="sg-icon sg-tone-run" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g></svg>
          <span class="sg-row__title">Sketch the editor toolbar</span><span class="sg-row__age">25m</span>
          <span class="sg-row__meta">assistant · drawing the button states</span>
        </div>
        <div class="sg-row" tabindex="0">
          <svg class="sg-icon sg-tone-idle" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3.6" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>
          <span class="sg-row__title">Terminal</span><span class="sg-row__age">1h</span>
          <span class="sg-row__meta">zsh · ~/code/notes</span>
        </div>
      </div>
    </div>
  </div>
</div>
</div>
`,
};

// A folded group keeps its head and hides its body.
export const Collapsed = {
  render: () => `
<div class="stage col rail">
<div class="sg-group is-collapsed">
  <div class="sg-group__head">
    <button class="sg-group__toggle" type="button" aria-expanded="false"><svg class="sg-icon sg-tone-done" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.2 6.4 4.8 9 9.8 3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><span>done</span><span class="sg-group__count">1</span></button>
    <svg class="sg-group__chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>
  </div>
  <div class="sg-group__body"></div>
</div>
</div>
`,
};


const playgroundRows = [
  { title: 'Fix the sync conflict on reconnect', age: '18m', meta: 'assistant · notes' },
  { title: 'Pick the app shell', age: '4m', meta: 'assistant · website' },
  { title: 'Update the release notes', age: '1h', meta: 'assistant · docs' },
  { title: 'Rename the export command', age: '2d', meta: 'assistant · cli' },
];

const groupRow = ({ title, age, meta }, tone, open) => `
    <div class="${classNames('sg-row', open && 'is-open')}" tabindex="0">
      ${statusGlyph(tone)}
      <span class="sg-row__title">${escapeHtml(title)}</span><span class="sg-row__age">${age}</span>
      ${open
        ? `<span class="sg-row__summary"><b>needs</b>approval to run the migration</span>
      <div class="sg-row__details">
        <div class="sg-detail"><span class="sg-detail__label">folder</span><span>~/code/notes</span></div>
        <div class="sg-row__actions"><button class="sg-btn sg-btn--primary" type="button"><kbd>Enter</kbd>open in editor</button></div>
      </div>`
        : `<span class="sg-row__meta">${meta}</span>`}
    </div>`;

export const Playground = {
  args: { label: 'needs you', tone: 'wait', rows: 2, action: 'close all', collapsed: false, firstRowOpen: true },
  argTypes: {
    tone: { control: 'inline-radio', options: ['wait', 'run', 'done', 'err', 'idle'], description: 'The glyph; `wait` also adds `--wait`.' },
    rows: { control: { type: 'range', min: 0, max: playgroundRows.length, step: 1 }, description: 'Rows in the body; the head counts them.' },
    action: { control: 'text', description: 'A head action shown on hover; empty for none.' },
    collapsed: { description: 'Folds the body (`.is-collapsed`).' },
    firstRowOpen: { description: 'Opens the first row to show its details (`.is-open`).' },
  },
  render: ({ label, tone, rows, action, collapsed, firstRowOpen }) => `
<div class="stage col rail">
<div class="${classNames('sg-group', tone === 'wait' && 'sg-group--wait', collapsed && 'is-collapsed')}">
  <div class="sg-group__head">
    <button class="sg-group__toggle" type="button" aria-expanded="${!collapsed}">${statusGlyph(tone)}<span>${escapeHtml(label)}</span><span class="sg-group__count">${rows}</span></button>
    ${action ? `<button class="sg-group__action" type="button">${escapeHtml(action)}</button>` : ''}
    <svg class="sg-group__chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>
  </div>
  <div class="sg-group__body">${playgroundRows.slice(0, rows).map((row, index) => groupRow(row, tone, firstRowOpen && index === 0)).join('')}
  </div>
</div>
</div>
`,
};
