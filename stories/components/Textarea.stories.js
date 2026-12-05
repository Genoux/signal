import readme from '../../docs/reference/components/Textarea/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Inputs/Textarea',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage col">
<textarea class="sg-textarea" aria-label="Note" id="f-note" placeholder="what this machine is for"></textarea>
</div>
`,
};

export const Playground = {
  args: { label: 'Note', value: '', placeholder: 'what this machine is for', invalid: false, disabled: false },
  argTypes: {
    label: { control: 'text', description: 'Accessible name (aria-label).' },
    placeholder: { control: 'text', description: 'An example of the value, never the label.' },
    invalid: { description: 'aria-invalid: the value is wrong.' },
  },
  render: ({ label, value, placeholder, invalid, disabled }) => `
<div class="stage col">
  <textarea class="sg-textarea" aria-label="${escapeHtml(label)}" placeholder="${escapeHtml(placeholder)}"${invalid ? ' aria-invalid="true"' : ''}${disabled ? ' disabled' : ''}>${escapeHtml(value)}</textarea>
</div>
`,
};
