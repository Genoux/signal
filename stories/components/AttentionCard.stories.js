import readme from '../../docs/reference/components/AttentionCard/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';
import { statusShapes } from '../support/glyphs.js';

export default {
  title: 'Components/Cards/AttentionCard',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage col rail">
<div class="sg-attn" tabindex="0">
  <div class="sg-attn__title">Fix sync conflict on reconnect</div>
  <div class="sg-attn__meta">assistant · laptop:atlas</div>
  <div class="sg-attn__status"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg><span>wants to run a command</span><em class="sg-attn__age">waiting 18m</em></div>
  <div class="sg-attn__cmd"><i class="sg-prompt">$</i> pnpm db:migrate</div>
  <div class="sg-attn__actions"><button class="sg-btn sg-btn--primary" type="button"><kbd>Enter</kbd>open in editor</button><button class="sg-btn" type="button"><kbd>l</kbd>locate</button></div>
</div>
<div class="sg-attn is-selected" tabindex="0">
  <div class="sg-attn__title">Pick the app shell</div>
  <div class="sg-attn__meta">assistant · workstation:notes</div>
  <div class="sg-attn__status"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg><span>is asking a question</span><em class="sg-attn__age">waiting 4m</em></div>
  <div class="sg-attn__question">Electron or Tauri for P0? Comparison is in the session.</div>
  <div class="sg-attn__actions"><button class="sg-btn sg-btn--primary" type="button"><kbd>Enter</kbd>open in editor</button><button class="sg-btn" type="button"><kbd>l</kbd>locate</button></div>
</div>
<div class="sg-attn sg-attn--err" tabindex="0">
  <div class="sg-attn__title">Deploy preview</div>
  <div class="sg-attn__meta">builder · laptop:website</div>
  <div class="sg-attn__status"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.5"/></svg><span>stopped on an error</span><em class="sg-attn__age">failed 2m</em></div>
  <div class="sg-attn__where">~/code/website · pnpm build · exit 1</div>
</div>
</div>
`,
};


const detailMarkup = {
  command: (text) => `<div class="sg-attn__cmd"><i class="sg-prompt">$</i> ${escapeHtml(text)}</div>`,
  question: (text) => `<div class="sg-attn__question">${escapeHtml(text)}</div>`,
  where: (text) => `<div class="sg-attn__where">${escapeHtml(text)}</div>`,
};

export const Playground = {
  args: {
    title: 'Fix sync conflict on reconnect',
    meta: 'assistant · laptop:notes',
    tone: 'wait',
    ask: 'wants to run a command',
    age: 'waiting 18m',
    detail: 'command',
    detailText: 'npm run migrate',
    actions: true,
    selected: false,
  },
  argTypes: {
    meta: { control: 'text', description: 'Agent and host.' },
    tone: { control: 'inline-radio', options: ['wait', 'err'], description: 'wait, or sg-attn--err for a stopped session.' },
    ask: { control: 'text', description: 'What the session needs, in the status line.' },
    detail: { control: 'inline-radio', options: Object.keys(detailMarkup), description: 'The command, the question, or where it stopped.' },
    actions: { description: 'Open in editor and locate.' },
    selected: { description: 'is-selected: the 2px focus ring.' },
  },
  render: ({ title, meta, tone, ask, age, detail, detailText, actions, selected }) => `
<div class="stage col rail">
<div class="${classNames('sg-attn', tone === 'err' && 'sg-attn--err', selected && 'is-selected')}" tabindex="0">
  <div class="sg-attn__title">${escapeHtml(title)}</div>
  <div class="sg-attn__meta">${escapeHtml(meta)}</div>
  <div class="sg-attn__status"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true">${statusShapes[tone]}</svg><span>${escapeHtml(ask)}</span><em class="sg-attn__age">${escapeHtml(age)}</em></div>
  ${detailMarkup[detail](detailText)}
  ${actions ? '<div class="sg-attn__actions"><button class="sg-btn sg-btn--primary" type="button"><kbd>Enter</kbd>open in editor</button><button class="sg-btn" type="button"><kbd>l</kbd>locate</button></div>' : ''}
</div>
</div>
`,
};
