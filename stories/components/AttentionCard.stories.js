import readme from '../../docs/reference/components/AttentionCard/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';
import { statusShapes } from '../support/glyphs.js';

export default {
  title: 'Components/Cards/AttentionCard',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

const detailMarkup = {
  command: (text) => `<div class="sg-attn__cmd"><i class="sg-prompt">$</i> ${escapeHtml(text)}</div>`,
  question: (text) => `<div class="sg-attn__question">${escapeHtml(text)}</div>`,
  where: (text) => `<div class="sg-attn__where">${escapeHtml(text)}</div>`,
};

const attention = ({ title, meta, tone = 'wait', ask, age, detail, detailText, actions, selected }) => `
<article class="${classNames('sg-attn', tone === 'err' && 'sg-attn--err', selected && 'is-selected')}" tabindex="0">
  <div class="sg-attn__head">
    <span class="sg-attn__title">${escapeHtml(title)}</span><em class="sg-attn__age">${escapeHtml(age)}</em>
    <div class="sg-attn__status"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true">${statusShapes[tone]}</svg><span>${escapeHtml(ask)}</span><span class="sg-attn__meta">${escapeHtml(meta)}</span></div>
  </div>
  ${detailMarkup[detail](detailText)}
  ${actions ? '<div class="sg-attn__actions"><button class="sg-btn sg-btn--ghost" type="button">later</button><button class="sg-btn sg-btn--primary" type="button">review</button></div>' : ''}
</article>`;

export const Examples = {
  render: () => `
<div class="stage col rail">
${attention({ title: 'Approve the database migration', meta: 'deploy · production', ask: 'waiting for approval', age: '18m', detail: 'command', detailText: 'npm run migrate', actions: true })}
${attention({ title: 'Choose a shipping carrier', meta: 'order 1042', ask: 'asking a question', age: '4m', detail: 'question', detailText: 'Express or standard? The customer did not say.', actions: true, selected: true })}
${attention({ title: 'Nightly backup', meta: 'archive', tone: 'err', ask: 'stopped on an error', age: '2m', detail: 'where', detailText: '~/backups · disk full · exit 1' })}
</div>
`,
};

export const Playground = {
  args: {
    title: 'Approve the database migration',
    meta: 'deploy · production',
    tone: 'wait',
    ask: 'waiting for approval',
    age: '18m',
    detail: 'command',
    detailText: 'npm run migrate',
    actions: true,
    selected: false,
  },
  argTypes: {
    meta: { control: 'text', description: 'Who or what asks, after the ask.' },
    tone: { control: 'inline-radio', options: ['wait', 'err'], description: 'wait, or sg-attn--err for something that stopped.' },
    ask: { control: 'text', description: 'What it needs, in the status line.' },
    age: { control: 'text', description: 'How long it has waited, at the title’s end.' },
    detail: { control: 'inline-radio', options: Object.keys(detailMarkup), description: 'The command, the question, or where it stopped.' },
    actions: { description: 'A plain button and the primary, at the end.' },
    selected: { description: 'is-selected: the 2px focus ring.' },
  },
  render: (args) => `
<div class="stage col rail">${attention(args)}
</div>
`,
};
