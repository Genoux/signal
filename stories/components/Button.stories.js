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
<div class="stage">
  <button class="sg-btn sg-btn--primary" type="button"><kbd>Enter</kbd>open in editor</button>
  <button class="sg-btn" type="button"><kbd>l</kbd>locate</button>
  <button class="sg-btn" type="button">cancel</button>
  <button class="sg-btn sg-btn--ghost" type="button" aria-pressed="true" id="demo-switch">live demo <span class="sg-switch" aria-hidden="true"></span></button>
  <button class="sg-btn sg-btn--ghost sg-btn--icon" type="button" aria-label="Settings"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 3.5h8M2 8.5h8" stroke="currentColor"/></svg></button>
  <button class="sg-btn sg-btn--lg" type="button">add</button>
  <button class="sg-btn is-armed" type="button">remove all</button>
  <button class="sg-btn sg-btn--danger" type="button">remove project</button>
  <button class="sg-btn" type="button" disabled><kbd>r</kbd>retry</button>
</div>
`,
};

export const Playground = {
  args: { label: 'open in editor', variant: 'primary', size: 'md', keycap: 'Enter', armed: false, disabled: false },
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
