import readme from '../../docs/reference/components/Toast/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Overlays/Toast',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage">
<div class="sg-toast" id="toast" role="status" aria-live="polite">billing · builder finished keyboard map</div>
</div>
`,
};

// A hidden toast is gone but still laid out, so its exit can play.
export const Hidden = {
  render: () => `
<div class="stage">
<div class="toast-row"><div class="sg-toast is-hidden" aria-hidden="true">atlas · assistant needs you</div><p class="note">.is-hidden: gone, but still laid out</p></div>
</div>
`,
};

export const Playground = {
  args: { message: 'notes · export finished', hidden: false },
  argTypes: {
    message: { control: 'text', description: 'What happened, in one line.' },
    hidden: { description: 'Gone, but still laid out so its exit can play (`.is-hidden`).' },
  },
  render: ({ message, hidden }) => `
<div class="stage">
<div class="${classNames('sg-toast', hidden && 'is-hidden')}"${hidden ? ' aria-hidden="true"' : ' role="status" aria-live="polite"'}>${escapeHtml(message)}</div>
</div>
`,
};
