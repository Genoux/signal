import readme from '../../docs/reference/components/ListRow/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';
import { statusGlyph, statusShapes } from '../support/glyphs.js';

export default {
  title: 'Components/Navigation/ListRow',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage col rail">
<div class="sg-row sg-row--err" tabindex="0">
  <svg class="sg-icon sg-tone-err" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.5"/></svg>
  <span class="sg-row__title">Timeline view tests</span><span class="sg-row__age">9m</span>
  <span class="sg-row__meta">billing · pnpm test · exit 1 · 3 failing in Timeline.spec</span>
</div>
<div class="sg-row" tabindex="0">
  <svg class="sg-icon sg-tone-run" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g></svg>
  <span class="sg-row__title sg-row__title--mono">pnpm dev</span><span class="sg-row__age">3h</span>
  <span class="sg-row__where">laptop · ~/code/atlas</span>
</div>
<div class="sg-row" tabindex="0">
  <svg class="sg-icon sg-tone-run" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g></svg>
  <span class="sg-row__title">Rewrite suggestion ranking</span><span class="sg-row__age">12m</span>
  <span class="sg-row__meta">atlas · 4 of 7 call sites moved to rank()</span>
</div>
<div class="sg-row is-selected sg-flash" tabindex="0">
  <svg class="sg-icon sg-tone-run" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g></svg>
  <span class="sg-row__title">Isometric map prototype</span><span class="sg-row__age">6m</span>
  <span class="sg-row__meta">atlas · laying out the map view</span>
</div>
<div class="sg-row" tabindex="0">
  <svg class="sg-icon sg-tone-done" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.2 6.4 4.8 9 9.8 3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
  <span class="sg-row__title">Landing page copy pass</span><span class="sg-row__age">41m</span>
  <span class="sg-row__meta">website · 3 files</span>
  <span class="sg-row__hint"><svg class="sg-icon sg-icon--xs" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.2 6.4 4.8 9 9.8 3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>ready to review</span>
</div>
<div class="sg-row" tabindex="0">
  <svg class="sg-icon sg-tone-idle" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3.6" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>
  <span class="sg-row__title">Resume or archive</span><span class="sg-row__age">2d</span>
  <span class="sg-row__meta">camera · quiet since tuesday</span>
</div>
</div>
`,
};


export const Playground = {
  args: { title: 'Rewrite the search ranking', age: '12m', meta: 'search · 4 of 7 call sites moved', tone: 'run', selected: false, mono: false, hint: '' },
  argTypes: {
    tone: { control: 'inline-radio', options: ['run', 'done', 'err', 'idle'], description: 'The status glyph; `err` also adds `--err`, which tints the meta line.' },
    selected: { description: 'The selected row (`.is-selected`).' },
    mono: { description: 'A command as the title, in mono (`__title--mono`).' },
    hint: { control: 'text', description: 'A done hint under the meta line, such as "ready to review"; empty for none.' },
  },
  render: ({ title, age, meta, tone, selected, mono, hint }) => `
<div class="stage col rail">
<div class="${classNames('sg-row', tone === 'err' && 'sg-row--err', selected && 'is-selected')}" tabindex="0">
  ${statusGlyph(tone)}
  <span class="${classNames('sg-row__title', mono && 'sg-row__title--mono')}">${escapeHtml(title)}</span><span class="sg-row__age">${escapeHtml(age)}</span>
  <span class="sg-row__meta">${escapeHtml(meta)}</span>
  ${hint ? `<span class="sg-row__hint"><svg class="sg-icon sg-icon--xs" viewBox="0 0 12 12" aria-hidden="true">${statusShapes.done}</svg>${escapeHtml(hint)}</span>` : ''}
</div>
</div>
`,
};
