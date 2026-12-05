import readme from '../../docs/reference/components/Skeleton/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Status/Skeleton',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage col">
<div aria-busy="true">
  <span class="sg-visually-hidden" role="status">Loading sessions</span>
  <span class="sg-skeleton" style="--sg-skeleton-w: 60%" aria-hidden="true"></span>
  <span class="sg-skeleton" style="--sg-skeleton-w: 85%" aria-hidden="true"></span>
  <span class="sg-skeleton sg-skeleton--block" aria-hidden="true"></span>
</div>
</div>
`,
};

export const Playground = {
  args: { message: 'Loading items', lines: 2, width: 70, block: true },
  argTypes: {
    message: { control: 'text', description: 'The hidden status a screen reader hears.' },
    lines: { control: { type: 'range', min: 0, max: 6 } },
    width: { control: { type: 'range', min: 10, max: 100, step: 5 }, description: 'Each line’s width, in percent (`--sg-skeleton-w`).' },
    block: { description: 'A row-sized block after the lines.' },
  },
  render: ({ message, lines, width, block }) => `
<div class="stage col">
<div aria-busy="true">
  <span class="sg-visually-hidden" role="status">${escapeHtml(message)}</span>
  ${Array.from({ length: Number(lines) }, () => `<span class="sg-skeleton" style="--sg-skeleton-w: ${Number(width)}%" aria-hidden="true"></span>`).join('\n  ')}
  ${block ? '<span class="sg-skeleton sg-skeleton--block" aria-hidden="true"></span>' : ''}
</div>
</div>
`,
};
