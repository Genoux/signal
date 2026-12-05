import readme from '../../docs/reference/components/Switch/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Inputs/Switch',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage">
<span class="sg-switch" aria-hidden="true"></span>
<span class="sg-switch is-on" aria-hidden="true"></span>
</div>
`,
};

export const Playground = {
  args: { label: 'update automatically', on: true },
  argTypes: {
    label: { control: 'text', description: "The setting's name on the owning button." },
    on: { description: 'aria-pressed on the owning button.' },
  },
  render: ({ label, on }) => `
<div class="stage">
  <button class="sg-btn sg-btn--ghost" type="button" aria-pressed="${on}">${escapeHtml(label)} <span class="sg-switch" aria-hidden="true"></span></button>
</div>
`,
};
