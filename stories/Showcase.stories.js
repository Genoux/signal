import { statusGlyph } from './support/glyphs.js';

export default { title: 'Showcase' };

const docsLink = (id) => `./?path=/docs/components-${id}--docs`;

// Each tile is a live specimen from the system, so the grid can never show a component that does not exist.
const tiles = [
  {
    name: 'Button',
    id: 'actions-button',
    preview: `<button class="sg-btn sg-btn--primary" type="button">save</button>
      <button class="sg-btn" type="button">cancel</button>
      <button class="sg-btn sg-btn--danger" type="button">delete</button>`,
  },
  {
    name: 'Form field',
    id: 'inputs-formfield',
    preview: `<label class="sg-field showcase-fill"><span class="sg-field__label">project name</span><input class="sg-input" type="text" value="website" aria-label="Project name"></label>`,
  },
  {
    name: 'Radio',
    id: 'inputs-radio',
    preview: `<fieldset class="sg-choices"><legend>backups</legend>
      <label class="sg-choice"><input class="sg-radio" type="radio" name="showcase-backup" checked>every night</label>
      <label class="sg-choice"><input class="sg-radio" type="radio" name="showcase-backup">every week</label></fieldset>`,
  },
  {
    name: 'Select',
    id: 'inputs-select',
    preview: `<label class="sg-field showcase-fill"><span class="sg-field__label">role</span><span class="sg-select"><select aria-label="Role"><option>editor</option><option>viewer</option></select></span></label>`,
  },
  {
    name: 'Switch',
    id: 'inputs-switch',
    preview: `<button class="sg-btn sg-btn--ghost" type="button" aria-pressed="true">auto-save <span class="sg-switch is-on" aria-hidden="true"></span></button>
      <button class="sg-btn sg-btn--ghost" type="button" aria-pressed="false">sync <span class="sg-switch" aria-hidden="true"></span></button>`,
  },
  {
    name: 'Tabs',
    id: 'navigation-tabs',
    preview: `<div class="sg-tabs showcase-fill" role="tablist" aria-label="Sections">
      <button class="sg-tab" role="tab" type="button" aria-selected="true">overview</button>
      <button class="sg-tab" role="tab" type="button" aria-selected="false">activity</button>
      <button class="sg-tab" role="tab" type="button" aria-selected="false">tasks <span class="sg-tab__count">3</span></button></div>`,
  },
  {
    name: 'Chip',
    id: 'chips-chip',
    preview: `<button class="sg-chip" type="button" aria-pressed="true">${statusGlyph('wait')}<b>2</b> waiting</button>
      <button class="sg-chip" type="button">${statusGlyph('run')}<b>4</b> running</button>
`,
  },
  {
    name: 'Tooltip',
    id: 'overlays-tooltip',
    preview: `<span class="anchored"><span class="sg-tooltip" role="tooltip" data-side="top">Copy the path</span>
      <button class="sg-btn" type="button">copy</button></span>`,
  },
  {
    name: 'Menu',
    id: 'overlays-menu',
    preview: `<div class="sg-popover sg-menu" role="menu" aria-label="File">
      <button class="sg-menu__item" role="menuitem" type="button">rename</button>
      <button class="sg-menu__item" role="menuitem" type="button">duplicate</button>
      <div class="sg-popover__rule" role="separator"></div>
      <button class="sg-menu__item sg-menu__item--danger" role="menuitem" type="button">delete</button></div>`,
  },
  {
    name: 'Attention card',
    id: 'cards-attentioncard',
    preview: `<article class="sg-attn showcase-fill">
      <div class="sg-attn__head"><span class="sg-attn__title">Approve the migration</span><em class="sg-attn__age">18m</em>
      <div class="sg-attn__status">${statusGlyph('wait')}<span>waiting for approval</span></div></div></article>`,
  },
  {
    name: 'Banner',
    id: 'status-banner',
    preview: `<div class="sg-banner sg-banner--done showcase-fill" role="status">${statusGlyph('done')}<span class="sg-banner__text">Backup finished.</span></div>`,
  },
  {
    name: 'Progress',
    id: 'status-progress',
    preview: `<div class="sg-field showcase-fill"><span class="sg-field__label" id="showcase-progress">importing · 4 of 7</span>
      <progress class="sg-progress" max="7" value="4" aria-labelledby="showcase-progress"></progress></div>`,
  },
];

export const Hero = {
  render: () => `
<section class="hero" aria-labelledby="hero-title">
  <div class="hero-copy">
    <h1 id="hero-title">Signal</h1>
    <p class="hero-lead">Design tokens and CSS components for application interfaces. Import the stylesheet, or read the tokens as JSON, from any framework.</p>
    <div class="hero-actions">
      <a class="sg-btn sg-btn--primary" href="${docsLink('actions-button')}" target="_top">browse components</a>
      <a class="sg-btn" href="./?path=/story/tokens--colour" target="_top">tokens</a>
    </div>
  </div>
  <ul class="showcase-grid" aria-label="Components">
    ${tiles
      .map(
        ({ name, id, preview }) => `<li class="showcase-tile">
      <div class="showcase-preview">${preview}</div>
      <a class="showcase-name" href="${docsLink(id)}" target="_top">${name}</a>
    </li>`,
      )
      .join('')}
  </ul>
</section>
`,
};

export const Principles = {
  render: () => `
<div class="principles-stage">
<h2>Principles</h2>
<p class="group-lead">Three rules decide almost every choice in the system.</p>
<div class="principles">
  <article class="principle">
    <div aria-hidden="true" class="principle-demo"><span class="sg-chip"><svg class="sg-icon sg-tone-run" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g></svg><b>4</b> running</span><span class="sg-chip"><svg class="sg-icon sg-tone-done" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.2 6.4 4.8 9 9.8 3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><b>2</b> done</span><span class="sg-chip"><svg class="sg-icon sg-tone-wait" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg><b>1</b> waiting</span></div>
    <h3>Quiet until needed</h3>
    <p>Surfaces, borders and text stay graphite. Only something waiting on you gets the loud colour, and nothing else pulses for attention.</p>
  </article>
  <article class="principle">
    <div aria-hidden="true" class="principle-demo principle-type"><span class="principle-sans">Approve the database migration</span><span class="principle-mono">deploy · production · 18m</span></div>
    <h3>Mono for machines, sans for prose</h3>
    <p>Names, paths, numbers and commands are set in JetBrains Mono. Sentences a person reads are set in Instrument Sans.</p>
  </article>
  <article class="principle">
    <div aria-hidden="true" class="principle-demo principle-glyphs"><span><svg class="sg-icon sg-tone-wait" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg>waiting</span><span><svg class="sg-icon sg-tone-run" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g></svg>running</span><span><svg class="sg-icon sg-tone-done" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.2 6.4 4.8 9 9.8 3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>done</span><span><svg class="sg-icon sg-tone-err" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.5"/></svg>failed</span><span><svg class="sg-icon sg-tone-idle" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3.6" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>asleep</span></div>
    <h3>Glyph, colour and word</h3>
    <p>A status is never colour alone. Each has its own glyph, and the word always sits beside it or in its accessible name.</p>
  </article>
</div>
</div>
`,
};
