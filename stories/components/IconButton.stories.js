import readme from '../../docs/reference/components/IconButton/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Actions/IconButton',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage">
<button class="sg-icon-btn" type="button" aria-label="Close"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.3"/></svg></button>
<button class="sg-icon-btn sg-icon-btn--bordered" type="button" aria-label="Go to session"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button>
</div>
`,
};

const glyphs = {
  close: '<svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.3"/></svg>',
  'go to': '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>',
};

export const Playground = {
  args: { label: 'Close', glyph: 'close', bordered: false },
  argTypes: {
    label: { control: 'text', description: 'The accessible name; the button has no other.' },
    glyph: { control: 'inline-radio', options: Object.keys(glyphs) },
    bordered: { description: 'Reads as a control when it sits on a row.' },
  },
  render: ({ label, glyph, bordered }) => `
<div class="stage">
  <button class="${classNames('sg-icon-btn', bordered && 'sg-icon-btn--bordered')}" type="button" aria-label="${escapeHtml(label)}">${glyphs[glyph]}</button>
</div>
`,
};
