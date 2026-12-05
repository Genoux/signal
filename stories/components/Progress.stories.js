import readme from '../../docs/reference/components/Progress/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Status/Progress',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage col">
<div class="sg-field">
  <span class="sg-field__label" id="p-index">indexing · 4 of 7</span>
  <progress class="sg-progress" max="7" value="4" aria-labelledby="p-index"></progress>
</div>
<div class="sg-field">
  <span class="sg-field__label" id="p-wait">connecting</span>
  <progress class="sg-progress" aria-labelledby="p-wait"></progress>
</div>
</div>
`,
};

export const Playground = {
  args: { label: 'indexing · 4 of 7', value: 4, max: 7, indeterminate: false },
  argTypes: {
    label: { control: 'text', description: 'The visible label that names the bar; put the count in it.' },
    value: { control: { type: 'number', min: 0 } },
    max: { control: { type: 'number', min: 1 } },
    indeterminate: { description: 'No known size: a still third of the track.' },
  },
  render: ({ label, value, max, indeterminate }) => `
<div class="stage col">
<div class="sg-field">
  <span class="sg-field__label" id="p-playground">${escapeHtml(label)}</span>
  <progress class="sg-progress"${indeterminate ? '' : ` max="${escapeHtml(max)}" value="${escapeHtml(value)}"`} aria-labelledby="p-playground"></progress>
</div>
</div>
`,
};
