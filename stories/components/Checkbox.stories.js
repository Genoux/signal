import readme from '../../docs/reference/components/Checkbox/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames } from '../support/dom.js';

export default {
  title: 'Components/Inputs/Checkbox',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage">
<span class="sg-checkbox" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.2 6.4 4.8 9 9.8 3" fill="none" stroke="var(--sg-text-on-accent)" stroke-width="1.8"/></svg></span>
<span class="sg-checkbox is-checked" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.2 6.4 4.8 9 9.8 3" fill="none" stroke="var(--sg-text-on-accent)" stroke-width="1.8"/></svg></span>
</div>
`,
};

export const Playground = {
  args: { checked: true },
  argTypes: {
    checked: { description: 'is-checked; the owning control can say it with aria-checked instead.' },
  },
  render: ({ checked }) => `
<div class="stage">
  <span class="${classNames('sg-checkbox', checked && 'is-checked')}" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.2 6.4 4.8 9 9.8 3" fill="none" stroke="var(--sg-text-on-accent)" stroke-width="1.8"/></svg></span>
</div>
`,
};
