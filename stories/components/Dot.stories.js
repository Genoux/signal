import readme from '../../docs/reference/components/Dot/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Status/Dot',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage">
<span class="sg-dot sg-dot--done" title="connected"></span>
<span class="sg-dot sg-dot--err" title="offline"></span>
<span class="sg-dot sg-dot--pulse" title="connecting"></span>
</div>
`,
};

export const Playground = {
  args: { state: 'done', label: 'connected' },
  argTypes: {
    state: { control: 'inline-radio', options: ['done', 'err', 'pulse'], description: 'Connected, offline or connecting.' },
    label: { control: 'text', description: 'The state in words; the dot is colour alone.' },
  },
  render: ({ state, label }) => `
<div class="stage">
<span class="sg-dot sg-dot--${state}" title="${escapeHtml(label)}"></span>
</div>
`,
};
