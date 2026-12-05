import readme from '../../docs/reference/components/SegmentedControl/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Actions/SegmentedControl',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage">
<div class="sg-segmented" role="group" aria-label="Zoom">
  <button type="button" id="zout" aria-label="Zoom out"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6h7" stroke="currentColor" stroke-width="1.3"/></svg></button>
  <output id="zval" aria-live="polite">2×</output>
  <button type="button" id="zin" aria-label="Zoom in"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6h7M6 2.5v7" stroke="currentColor" stroke-width="1.3"/></svg></button>
  <button type="button" id="zfit">fit</button>
</div>
</div>
`,
};

export const Playground = {
  args: { label: 'Zoom', value: '2×', fitLabel: 'fit' },
  argTypes: {
    label: { control: 'text', description: 'The group’s accessible name.' },
    value: { control: 'text', description: 'The current value, shown in the output.' },
    fitLabel: { control: 'text', description: 'A worded cell after the steps; empty for none.' },
  },
  render: ({ label, value, fitLabel }) => `
<div class="stage">
<div class="sg-segmented" role="group" aria-label="${escapeHtml(label)}">
  <button type="button" aria-label="Zoom out"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6h7" stroke="currentColor" stroke-width="1.3"/></svg></button>
  <output aria-live="polite">${escapeHtml(value)}</output>
  <button type="button" aria-label="Zoom in"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6h7M6 2.5v7" stroke="currentColor" stroke-width="1.3"/></svg></button>
  ${fitLabel ? `<button type="button">${escapeHtml(fitLabel)}</button>` : ''}
</div>
</div>
`,
};
