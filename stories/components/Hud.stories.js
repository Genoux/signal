import readme from '../../docs/reference/components/Hud/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Overlays/Hud',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage frame">
  <div class="sg-hud-slot sg-hud-slot--top-start"><button class="sg-btn sg-hud" type="button">back</button></div>
  <div class="sg-hud-slot sg-hud-slot--top-center"><button class="sg-btn sg-hud" type="button">landing page</button></div>
  <div class="sg-hud-slot sg-hud-slot--top-end"><button class="sg-btn sg-hud" type="button">fit</button></div>
  <div class="sg-hud-slot sg-hud-slot--bottom-start"><button class="sg-btn sg-hud" type="button" aria-label="Zoom out">−</button></div>
  <div class="sg-hud-slot sg-hud-slot--bottom-end"><button class="sg-btn sg-hud" type="button" aria-label="Zoom in">+</button></div>
  <div class="sg-hud-slot sg-hud-slot--bottom-center">
    <div class="sg-banner sg-banner--float" role="status"><svg class="sg-icon sg-tone-idle" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3.6" fill="none" stroke="currentColor" stroke-width="1.2"/></svg><span class="sg-banner__text"><span class="sg-banner__title">Not indexed.</span> <span class="sg-banner__note">Run it once.</span></span><span class="sg-banner__actions"><button class="sg-btn" type="button">index</button></span></div>
  </div>
</div>
`,
};

const hudSlots = ['top-start', 'top-center', 'top-end', 'bottom-start', 'bottom-center', 'bottom-end'];

export const Playground = {
  args: { slot: 'top-start', label: 'back', banner: 'Not indexed yet.' },
  argTypes: {
    slot: { control: 'inline-radio', options: hudSlots, description: 'Where the button floats (`.sg-hud-slot--*`).' },
    label: { control: 'text', description: 'The floating button’s label.' },
    banner: { control: 'text', description: 'A floating banner in the bottom centre; empty for none.' },
  },
  render: ({ slot, label, banner }) => `
<div class="stage frame">
  ${hudSlots
    .map((name) => [
      name,
      [
        name === slot && `<button class="sg-btn sg-hud" type="button">${escapeHtml(label)}</button>`,
        name === 'bottom-center' && banner && `<div class="sg-banner sg-banner--float" role="status"><svg class="sg-icon sg-tone-idle" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3.6" fill="none" stroke="currentColor" stroke-width="1.2"/></svg><span class="sg-banner__text"><span class="sg-banner__title">${escapeHtml(banner)}</span></span></div>`,
      ].filter(Boolean).join(''),
    ])
    .filter(([, content]) => content)
    .map(([name, content]) => `<div class="sg-hud-slot sg-hud-slot--${name}">${content}</div>`)
    .join('\n  ')}
</div>
`,
};
