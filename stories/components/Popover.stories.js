import readme from '../../docs/reference/components/Popover/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';
import { statusGlyph } from '../support/glyphs.js';

export default {
  title: 'Components/Overlays/Popover',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

const chevron = '<svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor"/></svg>';
const legendRows = [
  ['run', 'running'],
  ['wait', 'needs you'],
  ['done', 'done'],
  ['err', 'failed'],
];

const legend = (title) => `
<div class="sg-popover" data-side="bottom" role="dialog" aria-label="${escapeHtml(title)}">
  <div class="sg-popover__title">${escapeHtml(title)}</div>
  ${legendRows.map(([tone, word]) => `<div class="sg-popover__legend">${statusGlyph(tone)}${word}</div>`).join('')}
</div>`;

const panel = (title, text) => `
<aside class="sg-popover sg-popover--panel" aria-label="Details">
  <section class="sg-popover__section"><div class="sg-popover__title">${escapeHtml(title)}</div><p class="sg-lead">${escapeHtml(text)}</p></section>
  <section class="sg-popover__section"><div class="sg-popover__title">history · 2</div><p class="sg-lead">Moved the pricing table above the fold.</p></section>
</aside>`;

const trigger = (label) => `<button class="sg-btn" type="button" aria-expanded="true">${escapeHtml(label)}${chevron}</button>`;

export const Examples = {
  render: () => `
<div class="stage raised stage--top">
  <span class="anchored">${trigger('status')}${legend('what the glyphs mean')}</span>
  ${panel('summary', 'Rewriting the landing page copy. The pricing section is next.')}
</div>
`,
};

export const WithKeys = {
  name: 'List with keys',
  render: () => `
<div class="stage raised">
<div class="sg-popover" role="dialog" aria-label="Keys">
  <div class="sg-popover__title">recent</div>
  <div class="sg-row sg-row--menu" tabindex="0">${statusGlyph('done')}<span class="sg-row__title">Quarterly report</span><span class="sg-row__age">2h</span></div>
  <div class="sg-popover__rule"></div>
  <div class="sg-popover__keys"><kbd>Tab</kbd><span>next item</span><kbd>Enter</kbd><span>open it</span></div>
  <div class="sg-popover__rule"></div>
  <div class="sg-popover__legend">${statusGlyph('wait')}needs you</div>
</div>
</div>
`,
};

export const Playground = {
  args: { variant: 'default', side: 'bottom', title: 'what the glyphs mean', text: 'Rewriting the landing page copy.' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'panel'], description: '`panel` (`--panel`) is a tall side panel of sections.' },
    side: { control: 'inline-radio', options: ['bottom', 'none'], description: '`data-side`: the arrow toward its control.', if: { arg: 'variant', eq: 'default' } },
    text: { control: 'text', description: 'The panel section’s sentence.', if: { arg: 'variant', eq: 'panel' } },
  },
  render: ({ variant, side, title, text }) => `
<div class="stage raised">${
    variant === 'panel'
      ? panel(title, text)
      : `<span class="anchored">${trigger('status')}${legend(title).replace(' data-side="bottom"', side === 'none' ? '' : ' data-side="bottom"')}</span>`
  }
</div>
`,
};
