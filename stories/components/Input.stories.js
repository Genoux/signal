import readme from '../../docs/reference/components/Input/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Inputs/Input',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage col">
<input class="sg-input" type="text" placeholder="add a task" aria-label="Add a task">
<input class="sg-input sg-input--edit" type="text" value="workstation" aria-label="Rename">
<input class="sg-input sg-input--mono" type="text" value="https://openrouter.ai/api/v1" aria-label="Endpoint">
</div>
`,
};

export const Playground = {
  args: { label: 'Add a task', value: '', placeholder: 'add a task', variant: 'default', invalid: false, disabled: false },
  argTypes: {
    label: { control: 'text', description: 'Accessible name (aria-label).' },
    variant: { control: 'inline-radio', options: ['default', 'edit', 'mono'] },
    placeholder: { control: 'text', description: 'An example of the value, never the label.' },
    invalid: { description: 'aria-invalid: the value is wrong.' },
  },
  render: ({ label, value, placeholder, variant, invalid, disabled }) => `
<div class="stage col">
  <input class="${classNames('sg-input', variant !== 'default' && `sg-input--${variant}`)}" type="text" value="${escapeHtml(value)}" placeholder="${escapeHtml(placeholder)}" aria-label="${escapeHtml(label)}"${invalid ? ' aria-invalid="true"' : ''}${disabled ? ' disabled' : ''}>
</div>
`,
};
