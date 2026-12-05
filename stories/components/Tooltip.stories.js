import readme from '../../docs/reference/components/Tooltip/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';
import { statusGlyph } from '../support/glyphs.js';

export default {
  title: 'Components/Overlays/Tooltip',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage">
<div class="sg-tooltip">
  <div class="sg-tooltip__kicker">atlas</div>
  <div class="sg-tooltip__title">Fix sync conflict on reconnect</div>
  <div class="sg-tooltip__meta"><svg class="sg-icon sg-tone-wait" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg>needs you · 18m · assistant on laptop</div>
  <div class="sg-tooltip__code">$ pnpm db:migrate</div>
</div>
</div>
`,
};


export const Playground = {
  args: { kicker: 'notes', title: 'Fix the sync conflict on reconnect', tone: 'wait', meta: 'needs you · 18m · assistant', code: '$ npm run migrate' },
  argTypes: {
    kicker: { control: 'text', description: 'A line above the title, such as the project; empty for none.' },
    tone: { control: 'inline-radio', options: ['run', 'wait', 'done', 'err', 'idle'], description: 'The status glyph on the meta line.' },
    meta: { control: 'text', description: 'Repeats the status word beside the glyph.' },
    code: { control: 'text', description: 'A command; empty for none.' },
  },
  render: ({ kicker, title, tone, meta, code }) => `
<div class="stage">
<div class="sg-tooltip">
  ${kicker ? `<div class="sg-tooltip__kicker">${escapeHtml(kicker)}</div>` : ''}
  <div class="sg-tooltip__title">${escapeHtml(title)}</div>
  <div class="sg-tooltip__meta">${statusGlyph(tone)}${escapeHtml(meta)}</div>
  ${code ? `<div class="sg-tooltip__code">${escapeHtml(code)}</div>` : ''}
</div>
</div>
`,
};
