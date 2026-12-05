import readme from '../../docs/reference/components/KeyValue/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Cards/KeyValue',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage raised">
<div class="sg-kv"><span class="sg-kv__label">host</span><b class="sg-kv__value">laptop</b><span class="sg-kv__label">latency</span><b class="sg-kv__value">14 ms</b></div>
</div>
`,
};

export const Playground = {
  args: { pairs: { host: 'laptop', latency: '14 ms', branch: 'main' } },
  argTypes: {
    pairs: { control: 'object', description: 'Label to value, in order.' },
  },
  render: ({ pairs }) => `
<div class="stage raised">
<div class="sg-kv">${Object.entries(pairs)
    .map(([label, value]) => `<span class="sg-kv__label">${escapeHtml(label)}</span><b class="sg-kv__value">${escapeHtml(value)}</b>`)
    .join('')}</div>
</div>
`,
};
