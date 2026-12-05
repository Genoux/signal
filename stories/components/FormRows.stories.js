import readme from '../../docs/reference/components/FormRows/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Inputs/FormRows',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage col">
<form class="sg-form sg-form--rows" action="#" onsubmit="return false">
<div class="sg-field">
  <label class="sg-field__label" for="r-name">Name</label>
  <input class="sg-input" id="r-name" type="text" value="landing page">
</div>
<div class="sg-field">
  <label class="sg-field__label" for="r-size">Size</label>
  <span class="sg-select"><select id="r-size"><option>1440 × 900</option><option>390 × 844</option></select></span>
</div>
<div class="sg-field sg-field--top">
  <label class="sg-field__label" for="r-brief">Brief</label>
  <textarea class="sg-textarea" id="r-brief">Hero first, then the pricing table.</textarea>
</div>
<div class="sg-field">
  <label class="sg-field__label" for="r-path">Folder</label>
  <input class="sg-input sg-input--mono" id="r-path" type="text" value="~/code/website" aria-describedby="r-path-help">
  <span class="sg-field__help" id="r-path-help">Only read, never written to.</span>
</div>
</form>
</div>
`,
};

const controlMarkup = {
  input: ({ value, describedBy }) => `<input class="sg-input" id="playground-row" type="text" value="${escapeHtml(value)}"${describedBy}>`,
  select: ({ value, describedBy }) =>
    `<span class="sg-select"><select id="playground-row"${describedBy}><option>${escapeHtml(value)}</option></select></span>`,
  textarea: ({ value, describedBy }) => `<textarea class="sg-textarea" id="playground-row"${describedBy}>${escapeHtml(value)}</textarea>`,
};

export const Playground = {
  args: { label: 'Name', control: 'input', value: 'landing page', help: '', top: false },
  argTypes: {
    control: { control: 'inline-radio', options: Object.keys(controlMarkup) },
    value: { control: 'text', description: "The control's value; a select's one option." },
    help: { control: 'text', description: 'Help under the control; empty for none.' },
    top: { description: 'sg-field--top: the label sits on the first line of a taller control.' },
  },
  render: ({ label, control, value, help, top }) => `
<div class="stage col">
<form class="sg-form sg-form--rows" action="#" onsubmit="return false">
<div class="${classNames('sg-field', top && 'sg-field--top')}">
  <label class="sg-field__label" for="playground-row">${escapeHtml(label)}</label>
  ${controlMarkup[control]({ value, describedBy: help ? ' aria-describedby="playground-row-help"' : '' })}
  ${help ? `<span class="sg-field__help" id="playground-row-help">${escapeHtml(help)}</span>` : ''}
</div>
</form>
</div>
`,
};
