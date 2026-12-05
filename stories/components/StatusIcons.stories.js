import readme from '../../docs/reference/components/StatusIcons/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';
import { statusGlyph } from '../support/glyphs.js';

export default {
  title: 'Components/Status/StatusIcons',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage">
<div class="glyphs">
  <svg class="sg-icon sg-tone-wait" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg><b>needs you</b><span>diamond · status.wait</span>
  <svg class="sg-icon sg-tone-run" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g></svg><b>running</b><span>braille dots · status.run</span>
  <svg class="sg-icon sg-tone-done" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.2 6.4 4.8 9 9.8 3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><b>done</b><span>check · status.done</span>
  <svg class="sg-icon sg-tone-err" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.5"/></svg><b>failed</b><span>cross · status.err</span>
  <svg class="sg-icon sg-tone-idle" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3.6" fill="none" stroke="currentColor" stroke-width="1.2"/></svg><b>asleep</b><span>ring · status.idle</span>
  <svg class="sg-icon sg-tone-you" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="2.5" fill="currentColor"/></svg><b>you</b><span>any mark · accent</span>
</div>
</div>
`,
};

const notes = {
  run: 'braille dots · status.run',
  wait: 'diamond · status.wait',
  done: 'check · status.done',
  err: 'cross · status.err',
  idle: 'ring · status.idle',
  you: 'any mark · accent',
};

export const Playground = {
  args: { tone: 'run', word: 'running' },
  argTypes: {
    tone: { control: 'inline-radio', options: Object.keys(notes) },
    word: { control: 'text', description: 'The status word, always shown with the glyph.' },
  },
  render: ({ tone, word }) => `
<div class="stage">
<div class="glyphs">
  ${statusGlyph(tone)}<b>${escapeHtml(word)}</b><span>${notes[tone]}</span>
</div>
</div>
`,
};
