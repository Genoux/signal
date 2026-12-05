import readme from '../../docs/reference/components/Banner/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';
import { statusShapes } from '../support/glyphs.js';

export default {
  title: 'Components/Status/Banner',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage col">
<div class="sg-banner" role="status"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3.6" fill="none" stroke="currentColor" stroke-width="1.2"/></svg><span class="sg-banner__text">laptop is offline. Sessions there resume when it is back.</span></div>
<div class="sg-banner sg-banner--wait" role="status"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg><span class="sg-banner__text">2 agents need you.</span><span class="sg-banner__actions"><button class="sg-btn" type="button"><kbd>Tab</kbd>next</button></span></div>
<div class="sg-banner sg-banner--err" role="alert"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.5"/></svg><span class="sg-banner__text">Summaries failed: the endpoint refused the key.</span><span class="sg-banner__actions"><button class="sg-btn" type="button">retry</button></span></div>
<div class="sg-banner sg-banner--done" role="status"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.2 6.4 4.8 9 9.8 3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><span class="sg-banner__text">workstation is connected.</span></div>
<div class="sg-banner sg-banner--float sg-banner--err" role="alert"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.5"/></svg><span class="sg-banner__text"><span class="sg-banner__title">Indexing failed.</span> <span class="sg-banner__note" title="The app did not start on mock data: port 3000 is in use.">The app did not start on mock data: port 3000 is in use.</span></span><span class="sg-banner__actions"><button class="sg-btn" type="button">index again</button></span></div>
<div class="sg-banner sg-banner--float" role="status"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3.6" fill="none" stroke="currentColor" stroke-width="1.2"/></svg><span class="sg-banner__text"><span class="sg-banner__title">Changed since indexed.</span> <span class="sg-banner__note">The next shoot indexes it again.</span></span></div>
</div>
`,
};


export const Playground = {
  args: { tone: 'err', title: 'Summaries failed.', note: 'The endpoint refused the key.', action: 'retry', float: false },
  argTypes: {
    tone: { control: 'inline-radio', options: ['default', 'wait', 'err', 'done'], description: '`err` is announced as an alert.' },
    title: { control: 'text', description: 'What happened.' },
    note: { control: 'text', description: 'The way forward; truncates when floating. Empty for none.' },
    action: { control: 'text', description: 'One action button; empty for none.' },
    float: { description: 'One line floating over the page.' },
  },
  render: ({ tone, title, note, action, float }) => `
<div class="stage col">
<div class="${classNames('sg-banner', float && 'sg-banner--float', tone !== 'default' && `sg-banner--${tone}`)}" role="${tone === 'err' ? 'alert' : 'status'}"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true">${statusShapes[tone === 'default' ? 'idle' : tone]}</svg><span class="sg-banner__text"><span class="sg-banner__title">${escapeHtml(title)}</span>${note ? ` <span class="sg-banner__note" title="${escapeHtml(note)}">${escapeHtml(note)}</span>` : ''}</span>${action ? `<span class="sg-banner__actions"><button class="sg-btn" type="button">${escapeHtml(action)}</button></span>` : ''}</div>
</div>
`,
};
