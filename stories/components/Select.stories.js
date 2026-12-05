import readme from '../../docs/reference/components/Select/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Inputs/Select',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage col">
<div class="sg-field">
  <label class="sg-field__label" for="f-native">native select · Signal's list in Chromium 135+</label>
  <span class="sg-select"><select id="f-native"><option>assistant</option><option>builder</option><option>reviewer</option></select></span>
</div>
</div>
`,
};

export const Playground = {
  args: { label: 'agent', options: ['assistant', 'builder', 'reviewer'], chosen: 'builder', invalid: false, disabled: false },
  argTypes: {
    options: { control: 'object' },
    chosen: { control: 'text', description: 'The option shown as selected.' },
    invalid: { description: 'aria-invalid: the choice is wrong.' },
  },
  render: ({ label, options, chosen, invalid, disabled }) => `
<div class="stage col">
<div class="sg-field">
  <label class="sg-field__label" for="playground-select">${escapeHtml(label)}</label>
  <span class="sg-select"><select id="playground-select"${invalid ? ' aria-invalid="true"' : ''}${disabled ? ' disabled' : ''}>${options
    .map((option) => `<option${option === chosen ? ' selected' : ''}>${escapeHtml(option)}</option>`)
    .join('')}</select></span>
</div>
</div>
`,
};
