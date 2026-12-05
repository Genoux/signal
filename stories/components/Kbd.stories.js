import readme from '../../docs/reference/components/Kbd/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Chips/Kbd',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage">
<kbd>Enter</kbd>
<kbd>Tab</kbd>
<kbd>l</kbd>
<kbd>f</kbd>
<span class="sg-kbd">Esc</span>
</div>
`,
};

export const Playground = {
  args: { key: 'Enter' },
  argTypes: {
    key: { control: 'text', description: 'The key’s name as the app shows it.' },
  },
  render: ({ key }) => `
<div class="stage">
<kbd>${escapeHtml(key)}</kbd>
</div>
`,
};
