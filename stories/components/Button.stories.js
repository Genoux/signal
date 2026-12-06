import readme from '../../docs/reference/components/Button/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Actions/Button',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage col">
  <div class="stage-row">
    <button class="sg-btn sg-btn--primary" type="button">save</button>
    <button class="sg-btn" type="button">cancel</button>
    <button class="sg-btn sg-btn--ghost" type="button">skip</button>
    <button class="sg-btn sg-btn--danger" type="button">delete project</button>
  </div>
  <div class="stage-row">
    <button class="sg-btn" type="button">default</button>
    <button class="sg-btn sg-btn--lg" type="button">large</button>
    <button class="sg-btn sg-btn--ghost sg-btn--icon" type="button" aria-label="More"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><g fill="currentColor"><circle cx="2.5" cy="6" r="1"/><circle cx="6" cy="6" r="1"/><circle cx="9.5" cy="6" r="1"/></g></svg></button>
    <button class="sg-btn sg-btn--ghost" type="button" aria-pressed="true" id="demo-switch">live preview <span class="sg-switch" aria-hidden="true"></span></button>
  </div>
  <div class="stage-row">
    <button class="sg-btn sg-btn--primary" type="button"><kbd>Enter</kbd>open</button>
    <button class="sg-btn is-armed" type="button">remove all</button>
    <button class="sg-btn" type="button" disabled>retry</button>
  </div>
</div>
`,
};

export const Playground = {
  args: { label: 'save', variant: 'primary', size: 'md', keycap: '', armed: false, disabled: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'primary', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    keycap: { control: 'text', description: 'Shortcut shown before the label; empty for none.' },
    armed: { description: 'Waiting for a second press to confirm.' },
  },
  render: ({ label, variant, size, keycap, armed, disabled }) => `
<div class="stage">
  <button class="${classNames('sg-btn', variant !== 'default' && `sg-btn--${variant}`, size === 'lg' && 'sg-btn--lg', armed && 'is-armed')}" type="button"${disabled ? ' disabled' : ''}>${keycap ? `<kbd>${escapeHtml(keycap)}</kbd>` : ''}${escapeHtml(label)}</button>
</div>
`,
};
