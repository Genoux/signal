import readme from '../../docs/reference/components/Callout/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Map/Callout',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage ground col">
<span class="sg-callout sg-callout--pointer">run pnpm db:migrate?</span>
<span class="sg-callout sg-callout--err">exit 1 · 3 failing</span>
<span class="sg-callout sg-callout--run">4 of 7 moved</span>
<span class="sg-callout sg-callout--done">ready to review</span>
</div>
`,
};

export const Playground = {
  args: { text: 'run the migration?', tone: 'wait', pointer: true },
  argTypes: {
    text: { control: 'text', description: 'Why the hand is raised, in at most 20 characters.' },
    tone: { control: 'inline-radio', options: ['wait', 'err', 'run', 'done'], description: '`wait` (needs you) is the default and has no modifier.' },
    pointer: { description: 'Sits above its subject, pointing down (`--pointer`).' },
  },
  render: ({ text, tone, pointer }) => `
<div class="stage ground col">
<span class="${classNames('sg-callout', tone !== 'wait' && `sg-callout--${tone}`, pointer && 'sg-callout--pointer')}">${escapeHtml(text)}</span>
</div>
`,
};
