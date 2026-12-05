import readme from '../../docs/reference/components/StatStrip/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Navigation/StatStrip',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage">
<div class="sg-stats">
  <button class="sg-stat sg-stat--wait" type="button"><span class="sg-stat__value">2</span><span class="sg-stat__label">needs you</span></button>
  <button class="sg-stat" type="button"><span class="sg-stat__value">4</span><span class="sg-stat__label">running</span></button>
  <button class="sg-stat" type="button"><span class="sg-stat__value">2</span><span class="sg-stat__label">done</span></button>
  <button class="sg-stat is-zero" type="button"><span class="sg-stat__value">0</span><span class="sg-stat__label">failed</span></button>
</div>
</div>
`,
};

export const Playground = {
  args: { needsYou: 2, running: 4, done: 2, failed: 0 },
  argTypes: {
    needsYou: { control: { type: 'number', min: 0 }, description: 'The needs-you cell (`--wait`). A 0 in any cell dims it (`.is-zero`).' },
    running: { control: { type: 'number', min: 0 } },
    done: { control: { type: 'number', min: 0 } },
    failed: { control: { type: 'number', min: 0 } },
  },
  render: ({ needsYou, running, done, failed }) => `
<div class="stage">
<div class="sg-stats">
  ${[
    { label: 'needs you', value: needsYou, wait: true },
    { label: 'running', value: running },
    { label: 'done', value: done },
    { label: 'failed', value: failed },
  ].map(({ label, value, wait }) => `<button class="${classNames('sg-stat', wait && 'sg-stat--wait', !value && 'is-zero')}" type="button"><span class="sg-stat__value">${escapeHtml(value)}</span><span class="sg-stat__label">${label}</span></button>`).join('\n  ')}
</div>
</div>
`,
};
