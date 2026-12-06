import readme from '../../docs/reference/components/TabStrip/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';
import { agentGlyph, terminalGlyph } from '../support/glyphs.js';

export default {
  title: 'Components/Navigation/TabStrip',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage flush">
  <nav class="sg-tabstrip" aria-label="Open documents">
    <div class="sg-tabstrip__tab is-unread"><button class="sg-tabstrip__open" type="button"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><g stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M6 1.5v9M1.5 6h9M2.8 2.8l6.4 6.4M9.2 2.8 2.8 9.2"/></g></svg><span class="sg-tabstrip__label">Approve the migration</span><svg class="sg-icon sg-tone-wait" viewBox="0 0 12 12" role="img" aria-label="needs you"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg></button><button class="sg-tabstrip__close" type="button" aria-label="Close Approve the migration"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.3"/></svg></button></div>
    <div class="sg-tabstrip__tab"><button class="sg-tabstrip__open" type="button" aria-current="page"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 3.5 4.5 6 2 8.5M6 9h4" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="sg-tabstrip__label">terminal</span></button><button class="sg-tabstrip__close" type="button" aria-label="Close terminal"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.3"/></svg></button></div>
    <div class="sg-tabstrip__tab"><button class="sg-tabstrip__open" type="button"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><g stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M6 1.5v9M1.5 6h9M2.8 2.8l6.4 6.4M9.2 2.8 2.8 9.2"/></g></svg><span class="sg-tabstrip__label">Rewrite suggestion ranking</span></button><button class="sg-tabstrip__close" type="button" aria-label="Close Rewrite suggestion ranking"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.3"/></svg></button></div>
    <button class="sg-icon-btn" type="button" aria-label="New tab"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6h7M6 2.5v7" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button>
    <div class="sg-tabstrip__end"><span class="sg-tabstrip__meta">~/code/atlas</span><button class="sg-btn sg-btn--ghost" type="button" aria-pressed="false">tasks <span class="sg-tabstrip__count">3</span></button></div>
  </nav>
</div>
`,
};

const openDocuments = [
  { label: 'Review the migration', glyph: agentGlyph },
  { label: 'terminal', glyph: terminalGlyph },
  { label: 'Update the docs', glyph: agentGlyph },
  { label: 'build log', glyph: terminalGlyph },
];

const stripTab = ({ label, glyph }, current, unread) => `
    <div class="${classNames('sg-tabstrip__tab', unread && 'is-unread')}"><button class="sg-tabstrip__open" type="button"${current ? ' aria-current="page"' : ''}>${glyph}<span class="sg-tabstrip__label">${label}</span>${unread ? '<svg class="sg-icon sg-tone-wait" viewBox="0 0 12 12" role="img" aria-label="needs you"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg>' : ''}</button><button class="sg-tabstrip__close" type="button" aria-label="Close ${label}"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.3"/></svg></button></div>`;

export const Playground = {
  args: { tabs: 3, current: 1, unread: true, addButton: true, meta: '~/code/project', taskCount: 3 },
  argTypes: {
    tabs: { control: { type: 'range', min: 0, max: openDocuments.length, step: 1 } },
    current: { control: { type: 'range', min: 0, max: openDocuments.length - 1, step: 1 }, description: 'The tab whose open button has `aria-current="page"`, from 0.' },
    unread: { description: 'The first tab stopped on something not yet seen (`.is-unread`, with its status glyph).' },
    addButton: { description: 'The add button after the last tab.' },
    meta: { control: 'text', description: 'Where the documents live, at the end; empty for none.' },
    taskCount: { control: { type: 'number', min: 0 }, description: 'The count on the end button; 0 for none.' },
  },
  render: ({ tabs, current, unread, addButton, meta, taskCount }) => `
<div class="stage flush">
  <nav class="sg-tabstrip" aria-label="Open documents">${openDocuments.slice(0, tabs).map((openDocument, index) => stripTab(openDocument, index === current, unread && index === 0)).join('')}
    ${addButton ? '<button class="sg-icon-btn" type="button" aria-label="New tab"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6h7M6 2.5v7" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button>' : ''}
    <div class="sg-tabstrip__end">${meta ? `<span class="sg-tabstrip__meta">${escapeHtml(meta)}</span>` : ''}<button class="sg-btn sg-btn--ghost" type="button" aria-pressed="false">tasks${taskCount ? ` <span class="sg-tabstrip__count">${taskCount}</span>` : ''}</button></div>
  </nav>
</div>
`,
};
