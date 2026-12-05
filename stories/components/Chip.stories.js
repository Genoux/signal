import readme from '../../docs/reference/components/Chip/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';
import { statusGlyph } from '../support/glyphs.js';

export default {
  title: 'Components/Chips/Chip',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage">
<button class="sg-chip" type="button" aria-pressed="true"><svg class="sg-icon sg-tone-wait" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg><b>2</b> waiting</button>
<button class="sg-chip" type="button"><svg class="sg-icon sg-tone-run" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g></svg><b>4</b> running</button>
<button class="sg-chip is-zero" type="button"><svg class="sg-icon sg-tone-err" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.5"/></svg><b>0</b> failed</button>
</div>
`,
};


export const Playground = {
  args: { status: 'wait', count: 2, word: 'waiting', pressed: true },
  argTypes: {
    status: { control: 'inline-radio', options: ['wait', 'run', 'done', 'err', 'idle'] },
    count: { control: { type: 'number', min: 0 }, description: 'At 0 the chip stays, dimmed (`.is-zero`).' },
    word: { control: 'text', description: 'The status word beside the count.' },
    pressed: { description: 'The filter is on.' },
  },
  render: ({ status, count, word, pressed }) => `
<div class="stage">
<button class="${classNames('sg-chip', Number(count) === 0 && 'is-zero')}" type="button" aria-pressed="${pressed}">${statusGlyph(status)}<b>${escapeHtml(count)}</b> ${escapeHtml(word)}</button>
</div>
`,
};
