import readme from '../../docs/reference/components/EmptyState/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Status/EmptyState',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage col">
<div class="sg-empty">nothing needs you.<br>agents that ask for a decision land here.</div>
<div class="fill-box"><div class="sg-empty sg-empty--fill">no tasks yet.</div></div>
</div>
`,
};

export const Playground = {
  args: { now: 'nothing needs you.', next: 'items that ask for a decision land here.', fill: false },
  argTypes: {
    now: { control: 'text', description: 'What is true now.' },
    next: { control: 'text', description: 'What will land here; empty for one line.' },
    fill: { description: 'Takes the height of its container.' },
  },
  render: ({ now, next, fill }) => {
    const empty = `<div class="${classNames('sg-empty', fill && 'sg-empty--fill')}">${[now, next].filter(Boolean).map(escapeHtml).join('<br>')}</div>`;
    return `
<div class="stage col">
${fill ? `<div class="fill-box">${empty}</div>` : empty}
</div>
`;
  },
};
