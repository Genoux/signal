import readme from '../../docs/reference/components/GroupedList/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';
import { statusGlyph } from '../support/glyphs.js';

export default {
  title: 'Components/Navigation/GroupedList',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

const chevron = '<svg class="sg-group__chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';
const goTo = '<button class="sg-icon-btn sg-icon-btn--bordered sg-row__reveal" type="button" aria-label="Go to item"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button>';

export const Examples = {
  render: () => `
<div class="stage col rail">
<div class="sg-group sg-group--wait">
  <div class="sg-group__head">
    <button class="sg-group__toggle" type="button" aria-expanded="true">${statusGlyph('wait')}<span>needs you</span><span class="sg-group__count">2</span></button>
    <button class="sg-group__action" type="button">dismiss all</button>
    ${chevron}
  </div>
  <div class="sg-group__body">
    <div class="sg-row is-open" tabindex="0">
      ${statusGlyph('wait')}
      <span class="sg-row__title">Approve the database migration</span>
      <span class="sg-row__age"><span class="sg-row__age-value">18m</span>${goTo}</span>
      <span class="sg-row__summary"><b>needs</b>approval to run npm run migrate</span>
      <div class="sg-row__details">
        <div class="sg-detail"><span class="sg-detail__label">where</span><span>production</span></div>
        <div class="sg-detail"><span class="sg-detail__label">folder</span><button class="sg-link" type="button">~/apps/shop</button></div>
        <div class="sg-row__actions"><button class="sg-btn sg-btn--primary" type="button">review</button></div>
      </div>
    </div>
    <div class="sg-row is-hovered" tabindex="0">
      ${statusGlyph('wait')}
      <span class="sg-row__title">Choose a shipping carrier</span>
      <span class="sg-row__age"><span class="sg-row__age-value">4m</span>${goTo}</span>
      <span class="sg-row__meta">order 1042 · asking a question</span>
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
    <button class="sg-group__toggle" type="button" aria-expanded="true">${statusGlyph('run')}<span>in progress</span><span class="sg-group__count">3</span></button>
    ${chevron}
  </div>
  <div class="sg-group__body">
    <div class="sg-row" tabindex="0">
      ${statusGlyph('run')}
      <span class="sg-row__title">Import the customer list</span><span class="sg-row__age">12m</span>
      <div class="sg-summary">
        <div class="sg-summary__line is-need"><b>needs</b>nothing yet</div>
        <div class="sg-summary__line"><b>next</b>match the duplicates</div>
        <div class="sg-summary__line"><b>doing</b>4,100 of 7,800 rows read</div>
      </div>
    </div>
    <div class="sg-row sg-row--blocked" tabindex="0">
      ${statusGlyph('run')}
      <span class="sg-row__title">Seed the staging database</span><span class="sg-row__age">7m</span>
      <span class="sg-row__summary"><b>blocked</b>waits for the migration to be approved</span>
    </div>
    <div class="sg-row is-open" tabindex="0">
      ${statusGlyph('run')}
      <span class="sg-row__title">Website redesign</span><span class="sg-row__age">25m</span>
      <span class="sg-row__meta">2 tasks</span>
      <div class="sg-row__children">
        <div class="sg-row" tabindex="0">
          ${statusGlyph('run')}
          <span class="sg-row__title">Draw the pricing table</span><span class="sg-row__age">25m</span>
          <span class="sg-row__meta">design · second pass</span>
        </div>
        <div class="sg-row" tabindex="0">
          ${statusGlyph('idle')}
          <span class="sg-row__title">Write the launch post</span><span class="sg-row__age">1h</span>
          <span class="sg-row__meta">copy · not started</span>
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
    <button class="sg-group__toggle" type="button" aria-expanded="false">${statusGlyph('done')}<span>done</span><span class="sg-group__count">1</span></button>
    ${chevron}
  </div>
  <div class="sg-group__body"></div>
</div>
</div>
`,
};


const playgroundRows = [
  { title: 'Approve the database migration', age: '18m', meta: 'deploy · production' },
  { title: 'Choose a shipping carrier', age: '4m', meta: 'order 1042' },
  { title: 'Update the release notes', age: '1h', meta: 'docs' },
  { title: 'Rename the export command', age: '2d', meta: 'cli' },
];

const groupRow = ({ title, age, meta }, tone, open) => `
    <div class="${classNames('sg-row', open && 'is-open')}" tabindex="0">
      ${statusGlyph(tone)}
      <span class="sg-row__title">${escapeHtml(title)}</span><span class="sg-row__age">${age}</span>
      ${open
        ? `<span class="sg-row__summary"><b>needs</b>approval to run the migration</span>
      <div class="sg-row__details">
        <div class="sg-detail"><span class="sg-detail__label">where</span><span>production</span></div>
        <div class="sg-row__actions"><button class="sg-btn sg-btn--primary" type="button">review</button></div>
      </div>`
        : `<span class="sg-row__meta">${meta}</span>`}
    </div>`;

export const Playground = {
  args: { label: 'needs you', tone: 'wait', rows: 2, action: 'dismiss all', collapsed: false, firstRowOpen: true },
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
    ${chevron}
  </div>
  <div class="sg-group__body">${playgroundRows.slice(0, rows).map((row, index) => groupRow(row, tone, firstRowOpen && index === 0)).join('')}
  </div>
</div>
</div>
`,
};
