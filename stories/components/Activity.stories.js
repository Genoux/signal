import readme from '../../docs/reference/components/Activity/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';
import { statusGlyph } from '../support/glyphs.js';

const stateTones = { running: 'run', done: 'done', failed: 'err' };

export default {
  title: 'Components/Status/Activity',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage col">
<section class="sg-activity" aria-label="Indexing">
  <div class="sg-activity__head"><svg class="sg-icon sg-tone-run" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g></svg><span class="sg-activity__title">indexing · reading the app</span><time class="sg-activity__meta" datetime="PT1M24S">1:24</time></div>
  <div class="sg-activity__now">reading src/app/api/people/route.ts</div>
</section>
<section class="sg-activity sg-hud" aria-label="Shooting">
  <div class="sg-activity__head"><svg class="sg-icon sg-tone-run" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g></svg><span class="sg-activity__title">shooting the screens</span><span class="sg-activity__meta">3 of 7</span></div>
  <progress class="sg-progress" max="7" value="3" aria-label="Screens shot"></progress>
  <ol class="sg-activity__steps">
    <li><svg class="sg-icon sg-tone-done" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.2 6.4 4.8 9 9.8 3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><span>pricing</span></li>
    <li class="is-current"><svg class="sg-icon sg-tone-run" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g></svg><span>settings, dark theme</span></li>
  </ol>
</section>
<section class="sg-activity sg-activity--err" aria-label="Indexing">
  <div class="sg-activity__head"><svg class="sg-icon sg-tone-err" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.5"/></svg><span class="sg-activity__title">indexing failed</span><time class="sg-activity__meta" datetime="PT2M3S">2:03</time></div>
  <div class="sg-activity__now">The app did not start on mock data: port 3000 is in use.</div>
</section>
</div>
`,
};


export const Playground = {
  args: { state: 'running', title: 'indexing · reading the app', meta: '3 of 7', now: 'reading src/pages/settings.ts', value: 3, max: 7, hud: false },
  argTypes: {
    state: { control: 'inline-radio', options: Object.keys(stateTones), description: 'A failure tints `__now`, which then wraps.' },
    title: { control: 'text', description: 'The work, and its step after a middle dot.' },
    meta: { control: 'text', description: 'Elapsed time or a count.' },
    now: { control: 'text', description: 'The one thing it touches now, or the reason it failed; empty for none.' },
    value: { control: { type: 'number', min: 0 } },
    max: { control: { type: 'number', min: 0 }, description: 'Work of a known size shows a progress bar; 0 for none.' },
    hud: { description: 'Floats it over a canvas.' },
  },
  render: ({ state, title, meta, now, value, max, hud }) => `
<div class="stage col">
<section class="${classNames('sg-activity', state === 'failed' && 'sg-activity--err', hud && 'sg-hud')}" aria-label="${escapeHtml(title)}">
  <div class="sg-activity__head">${statusGlyph(stateTones[state])}<span class="sg-activity__title">${escapeHtml(title)}</span><span class="sg-activity__meta">${escapeHtml(meta)}</span></div>
  ${Number(max) > 0 ? `<progress class="sg-progress" max="${escapeHtml(max)}" value="${escapeHtml(value)}" aria-label="${escapeHtml(title)}"></progress>` : ''}
  ${now ? `<div class="sg-activity__now">${escapeHtml(now)}</div>` : ''}
</section>
</div>
`,
};
