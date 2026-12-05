import readme from '../../docs/reference/components/Disclosure/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Navigation/Disclosure',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage col">
<div>
  <details class="sg-disclosure" open>
    <summary>Why is this session asleep?</summary>
    <div class="sg-disclosure__body">Nothing has written to its terminal for an hour. Resume it to wake the agent.</div>
  </details>
  <details class="sg-disclosure">
    <summary>What leaves this machine?</summary>
    <div class="sg-disclosure__body">Only redacted summaries, sent to the endpoint you set.</div>
  </details>
</div>
</div>
`,
};

export const Playground = {
  args: { summary: 'Why is this session paused?', body: 'Nothing has changed for an hour. Resume it to continue.', open: true },
  argTypes: {
    summary: { description: 'The question the body answers.' },
    open: { description: 'Starts expanded (`open`).' },
  },
  render: ({ summary, body, open }) => `
<div class="stage col">
<div>
  <details class="sg-disclosure"${open ? ' open' : ''}>
    <summary>${escapeHtml(summary)}</summary>
    <div class="sg-disclosure__body">${escapeHtml(body)}</div>
  </details>
</div>
</div>
`,
};
