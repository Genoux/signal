import readme from '../../docs/reference/components/Tag/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Chips/Tag',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage">
<span class="sg-tag">sample data</span>
<button class="sg-tag sg-tag--button" type="button">esc</button>
</div>
`,
};

export const Playground = {
  args: { label: 'sample data', button: false },
  argTypes: {
    label: { control: 'text', description: 'One or two lowercase words.' },
    button: { description: 'A tag that acts, as a 24px button.' },
  },
  render: ({ label, button }) => `
<div class="stage">
${button ? `<button class="sg-tag sg-tag--button" type="button">${escapeHtml(label)}</button>` : `<span class="sg-tag">${escapeHtml(label)}</span>`}
</div>
`,
};
