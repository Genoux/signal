import readme from '../../docs/reference/components/Tooltip/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';
import { statusGlyph } from '../support/glyphs.js';

export default {
  title: 'Components/Overlays/Tooltip',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

const copyIcon =
  '<svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><rect x="3.5" y="3.5" width="6" height="6" rx="1" fill="none" stroke="currentColor"/><path d="M2.5 7.5v-5h5" fill="none" stroke="currentColor"/></svg>';

export const Examples = {
  render: () => `
<div class="stage stage--top">
  <span class="anchored">
    <span class="sg-tooltip" role="tooltip" data-side="top">Copy the path</span>
    <button class="sg-icon-btn sg-icon-btn--bordered" type="button" aria-label="Copy the path">${copyIcon}</button>
  </span>
  <span class="anchored">
    <span class="sg-tooltip" role="tooltip" data-side="top">Save<kbd class="sg-kbd">Ctrl S</kbd></span>
    <button class="sg-btn" type="button">save</button>
  </span>
  <span class="anchored anchored--row">
    <button class="sg-btn" type="button">report.pdf</button>
    <span class="sg-tooltip" role="tooltip" data-side="end">
      <span class="sg-tooltip__kicker">documents</span>
      <span class="sg-tooltip__title">Quarterly report</span>
      <span class="sg-tooltip__meta">${statusGlyph('done')}done · edited 2h ago</span>
      <span class="sg-tooltip__code">~/documents/report-q3.pdf</span>
    </span>
  </span>
</div>
`,
};

export const Playground = {
  args: { label: 'Copy the path', side: 'top', keycap: '', title: '', kicker: '', tone: 'done', meta: 'done · edited 2h ago', code: '' },
  argTypes: {
    label: { control: 'text', description: 'The one-line tip. Ignored when the tooltip has a title.' },
    side: { control: 'inline-radio', options: ['top', 'bottom', 'start', 'end', 'none'], description: '`data-side`: where it sits against its anchor; draws the arrow.' },
    keycap: { control: 'text', description: 'A shortcut after the label; empty for none.' },
    title: { control: 'text', description: 'A title makes it the rich kind; empty for a plain tip.' },
    kicker: { control: 'text', description: 'A line above the title; empty for none.', if: { arg: 'title', truthy: true } },
    tone: { control: 'inline-radio', options: ['run', 'wait', 'done', 'err', 'idle'], description: 'The status glyph on the meta line.', if: { arg: 'title', truthy: true } },
    meta: { control: 'text', description: 'Repeats the status word beside the glyph.', if: { arg: 'title', truthy: true } },
    code: { control: 'text', description: 'A command; empty for none.', if: { arg: 'title', truthy: true } },
  },
  render: ({ label, side, keycap, title, kicker, tone, meta, code }) => {
    const content = title
      ? `${kicker ? `<span class="sg-tooltip__kicker">${escapeHtml(kicker)}</span>` : ''}
      <span class="sg-tooltip__title">${escapeHtml(title)}</span>
      <span class="sg-tooltip__meta">${statusGlyph(tone)}${escapeHtml(meta)}</span>
      ${code ? `<span class="sg-tooltip__code">${escapeHtml(code)}</span>` : ''}`
      : `${escapeHtml(label)}${keycap ? `<kbd class="sg-kbd">${escapeHtml(keycap)}</kbd>` : ''}`;
    const tip = `<span class="sg-tooltip" role="tooltip"${side === 'none' ? '' : ` data-side="${side}"`}>${content}</span>`;
    const anchor = '<button class="sg-btn" type="button">anchor</button>';
    const row = side === 'start' || side === 'end';
    const before = side === 'top' || side === 'start';
    return `
<div class="stage">
  <span class="anchored${row ? ' anchored--row' : ''}">${before ? tip + anchor : anchor + tip}</span>
</div>
`;
  },
};
