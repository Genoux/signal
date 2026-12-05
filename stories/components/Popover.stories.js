import readme from '../../docs/reference/components/Popover/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';
import { statusGlyph } from '../support/glyphs.js';

export default {
  title: 'Components/Overlays/Popover',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage raised">
<div class="sg-popover">
  <div class="sg-popover__title">needs you · 2</div>
  <div class="sg-row sg-row--menu" tabindex="0">
    <svg class="sg-icon sg-tone-wait" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg>
    <span class="sg-row__title">Fix sync conflict</span><span class="sg-row__age">18m</span>
    <span class="sg-row__meta">assistant · laptop:atlas</span>
  </div>
  <div class="sg-popover__rule"></div>
  <div class="sg-popover__legend"><svg class="sg-icon sg-tone-wait" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg>needs you</div>
  <div class="sg-popover__keys"><kbd>Tab</kbd><span>next waiting</span><kbd>Enter</kbd><span>open it</span></div>
</div>
<aside class="sg-popover sg-popover--panel" aria-label="Project">
  <section class="sg-popover__section"><div class="sg-popover__title">summary</div><p class="sg-lead">Moving the finder onto the palette. Dropdowns and forms are next.</p></section>
  <section class="sg-popover__section"><div class="sg-popover__title">journey · 2</div><p class="sg-lead">Rendered the finder with the palette parts.</p></section>
</aside>
</div>
`,
};


const listPopover = ({ title, text, legend, keys }) => `
<div class="sg-popover">
  <div class="sg-popover__title">${escapeHtml(title)}</div>
  <div class="sg-row sg-row--menu" tabindex="0">
    ${statusGlyph('wait')}
    <span class="sg-row__title">${escapeHtml(text)}</span><span class="sg-row__age">18m</span>
  </div>
  ${legend || keys ? '<div class="sg-popover__rule"></div>' : ''}
  ${legend ? `<div class="sg-popover__legend">${statusGlyph('wait')}needs you</div>` : ''}
  ${keys ? '<div class="sg-popover__keys"><kbd>Tab</kbd><span>next waiting</span><kbd>Enter</kbd><span>open it</span></div>' : ''}
</div>`;

const panelPopover = ({ title, text }) => `
<aside class="sg-popover sg-popover--panel" aria-label="${escapeHtml(title)}">
  <section class="sg-popover__section"><div class="sg-popover__title">${escapeHtml(title)}</div><p class="sg-lead">${escapeHtml(text)}</p></section>
</aside>`;

export const Playground = {
  args: { variant: 'default', title: 'needs you · 1', text: 'Fix the sync conflict', legend: true, keys: true },
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'panel'], description: '`panel` (`--panel`) is a tall side panel of sections.' },
    text: { control: 'text', description: 'The row’s title, or the panel section’s sentence.' },
    legend: { description: 'A glyph legend after a rule.', if: { arg: 'variant', eq: 'default' } },
    keys: { description: 'The keys that work, after a rule.', if: { arg: 'variant', eq: 'default' } },
  },
  render: (args) => `
<div class="stage raised">${args.variant === 'panel' ? panelPopover(args) : listPopover(args)}
</div>
`,
};
