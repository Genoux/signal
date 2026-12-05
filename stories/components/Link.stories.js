import readme from '../../docs/reference/components/Link/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Actions/Link',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage">
<p class="note"><button class="sg-link sg-link--underlined" type="button">show archived</button> · <button class="sg-link" type="button">open folder</button> · <button class="sg-link is-armed" type="button">clear all</button> · <button class="sg-link sg-link--subtle" type="button">hide</button></p>
</div>
`,
};

export const Playground = {
  args: { label: 'show archived', variant: 'default', armed: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'underlined', 'subtle'] },
    armed: { description: 'About to destroy something.' },
  },
  render: ({ label, variant, armed }) => `
<div class="stage">
<p class="note"><button class="${classNames('sg-link', variant !== 'default' && `sg-link--${variant}`, armed && 'is-armed')}" type="button">${escapeHtml(label)}</button></p>
</div>
`,
};
