import readme from '../../docs/reference/components/NavList/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';
import { agentGlyph, statusGlyph, terminalGlyph } from '../support/glyphs.js';

export default {
  title: 'Components/Navigation/NavList',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage">
<nav class="sg-nav" aria-label="Workspace">
  <a class="sg-nav__item" href="#lists" aria-current="page"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 3.5 6 6 1 3.5Z" fill="none" stroke="currentColor"/></svg><span class="sg-nav__label">Overview</span><span class="sg-nav__count sg-nav__count--wait">1 needs you</span></a>
  <a class="sg-nav__item" href="#lists"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><rect x="1.5" y="1.5" width="9" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M3.8 6.1 5.3 7.6 8.2 4.6" fill="none" stroke="currentColor" stroke-width="1.1"/></svg><span class="sg-nav__label">Tasks</span><span class="sg-nav__count">3</span></a>
  <div class="sg-section-head"><span>projects</span><span class="sg-section-head__count">2</span></div>
  <div class="sg-nav__group">
    <div class="sg-nav__item" role="link" tabindex="0"><button class="sg-nav__fold" type="button" aria-expanded="true" aria-label="Hide its sessions"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button><span class="sg-nav__label">atlas</span><svg class="sg-icon sg-tone-wait" viewBox="0 0 12 12" role="img" aria-label="needs you"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg><span class="sg-nav__actions"><button class="sg-icon-btn" type="button" aria-label="Project menu"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6h.01M6 6h.01M9.5 6h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button><button class="sg-icon-btn" type="button" aria-label="New terminal or agent"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6h7M6 2.5v7" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button></span></div>
    <div class="sg-nav__children">
      <div class="sg-nav__item is-unread" role="link" tabindex="0"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><g stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M6 1.5v9M1.5 6h9M2.8 2.8l6.4 6.4M9.2 2.8 2.8 9.2"/></g></svg><span class="sg-nav__label">Approve the migration</span><span class="sg-nav__meta">4m</span><svg class="sg-icon sg-tone-wait" viewBox="0 0 12 12" role="img" aria-label="needs you"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg></div>
      <div class="sg-nav__item" role="link" tabindex="0" aria-current="page"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 3.5 4.5 6 2 8.5M6 9h4" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="sg-nav__label">terminal</span><span class="sg-nav__meta">now</span></div>
      <div class="sg-nav__item is-ended" role="link" tabindex="0"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><g stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M6 1.5v9M1.5 6h9M2.8 2.8l6.4 6.4M9.2 2.8 2.8 9.2"/></g></svg><span class="sg-nav__label">Rewrite suggestion ranking</span><span class="sg-nav__meta">ended</span><svg class="sg-icon sg-tone-idle" viewBox="0 0 12 12" role="img" aria-label="ended"><circle cx="6" cy="6" r="3.6" fill="none" stroke="currentColor" stroke-width="1.2"/></svg></div>
    </div>
  </div>
  <div class="sg-nav__group"><div class="sg-nav__item" role="link" tabindex="0"><button class="sg-nav__fold" type="button" aria-expanded="false" aria-label="No sessions" disabled><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button><span class="sg-nav__label">website</span><span class="sg-nav__meta">workstation</span><span class="sg-nav__actions"><button class="sg-icon-btn" type="button" aria-label="Project menu"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6h.01M6 6h.01M9.5 6h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></span></div></div>
</nav>
</div>
`,
};

const waitGlyph = statusGlyph('wait', 'needs you');
const endedGlyph = statusGlyph('idle', 'ended');

const sessions = [
  { label: 'Review the migration', glyph: agentGlyph, age: '4m' },
  { label: 'terminal', glyph: terminalGlyph, age: 'now' },
  { label: 'Update the docs', glyph: agentGlyph, age: '1h' },
];
const navRows = ['overview', 'tasks', 'project', ...sessions.map(({ label }) => label)];
const currentAttribute = (row, current) => (row === current ? ' aria-current="page"' : '');

const sessionRow = ({ label, glyph, age }, { current, unread, ended }) => `
      <div class="${classNames('sg-nav__item', unread && 'is-unread', ended && 'is-ended')}" role="link" tabindex="0"${currentAttribute(label, current)}>${glyph}<span class="sg-nav__label">${label}</span><span class="sg-nav__meta">${ended ? 'ended' : age}</span>${unread ? waitGlyph : ''}${ended ? endedGlyph : ''}</div>`;

export const Playground = {
  args: { project: 'website', current: 'terminal', expanded: true, unread: true, ended: true, waitCount: 1 },
  argTypes: {
    project: { control: 'text', description: 'The folder row’s label.' },
    current: { control: 'select', options: [...navRows, 'none'], description: 'The row with `aria-current="page"`; its folder is outlined.' },
    expanded: { description: 'The fold’s `aria-expanded`; its sessions show when true.' },
    unread: { description: 'The first session stopped on something not yet seen (`.is-unread`).' },
    ended: { description: 'The last session is over (`.is-ended`).' },
    waitCount: { control: { type: 'number', min: 0 }, description: 'What waits on the owner, on the overview row (`__count--wait`); 0 for none.' },
  },
  render: ({ project, current, expanded, unread, ended, waitCount }) => `
<div class="stage">
<nav class="sg-nav" aria-label="Workspace">
  <a class="sg-nav__item" href="#overview"${currentAttribute('overview', current)}><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 3.5 6 6 1 3.5Z" fill="none" stroke="currentColor"/></svg><span class="sg-nav__label">Overview</span>${waitCount ? `<span class="sg-nav__count sg-nav__count--wait">${escapeHtml(waitCount)} needs you</span>` : ''}</a>
  <a class="sg-nav__item" href="#tasks"${currentAttribute('tasks', current)}><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><rect x="1.5" y="1.5" width="9" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M3.8 6.1 5.3 7.6 8.2 4.6" fill="none" stroke="currentColor" stroke-width="1.1"/></svg><span class="sg-nav__label">Tasks</span><span class="sg-nav__count">3</span></a>
  <div class="sg-section-head"><span>projects</span><span class="sg-section-head__count">1</span></div>
  <div class="sg-nav__group">
    <div class="sg-nav__item" role="link" tabindex="0"${currentAttribute('project', current)}><button class="sg-nav__fold" type="button" aria-expanded="${expanded}" aria-label="${expanded ? 'Hide its sessions' : 'Show its sessions'}"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button><span class="sg-nav__label">${escapeHtml(project)}</span>${unread ? waitGlyph : ''}<span class="sg-nav__actions"><button class="sg-icon-btn" type="button" aria-label="Project menu"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6h.01M6 6h.01M9.5 6h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></span></div>
    ${expanded ? `<div class="sg-nav__children">${sessions.map((session, index) => sessionRow(session, { current, unread: unread && index === 0, ended: ended && index === sessions.length - 1 })).join('')}
    </div>` : ''}
  </div>
</nav>
</div>
`,
};

export const CurrentRow = {
  ...Playground,
  name: 'Current row with actions',
  args: { ...Playground.args, current: 'project' },
};
