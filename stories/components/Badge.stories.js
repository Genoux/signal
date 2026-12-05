import readme from '../../docs/reference/components/Badge/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Chips/Badge',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage">
<span class="sg-badge">1</span>
<span class="sg-badge">12</span>
</div>
`,
};

export const Playground = {
  args: { count: 2 },
  argTypes: {
    count: { control: { type: 'number', min: 1 }, description: 'Waiting sessions; hide the badge at zero.' },
  },
  render: ({ count }) => `
<div class="stage">
<span class="sg-badge">${escapeHtml(count)}</span>
</div>
`,
};
