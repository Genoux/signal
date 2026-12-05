import readme from '../../docs/reference/components/Tabs/README.md?raw';
import { docsFrom } from '../support/docs.js';

export default {
  title: 'Components/Navigation/Tabs',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage flush raised">
  <div class="sg-tabs" role="tablist" id="tabs">
    <button class="sg-tab" role="tab" type="button" aria-selected="true">today</button>
    <button class="sg-tab" role="tab" type="button" aria-selected="false">projects</button>
    <button class="sg-tab" role="tab" type="button" aria-selected="false">tasks <span class="sg-tab__count">3</span></button>
  </div>
</div>
`,
};

const tabLabels = ['today', 'projects', 'tasks', 'notes', 'archive'];

export const Playground = {
  args: { tabs: 3, selected: 0, count: 3 },
  argTypes: {
    tabs: { control: { type: 'range', min: 2, max: tabLabels.length, step: 1 } },
    selected: { control: { type: 'range', min: 0, max: tabLabels.length - 1, step: 1 }, description: 'The tab with `aria-selected="true"`, from 0.' },
    count: { control: { type: 'number', min: 0 }, description: 'A count on the last tab; 0 for none.' },
  },
  render: ({ tabs, selected, count }) => `
<div class="stage flush raised">
  <div class="sg-tabs" role="tablist">
    ${tabLabels.slice(0, tabs).map((label, index) => `<button class="sg-tab" role="tab" type="button" aria-selected="${index === Math.min(selected, tabs - 1)}">${label}${index === tabs - 1 && count ? ` <span class="sg-tab__count">${count}</span>` : ''}</button>`).join('\n    ')}
  </div>
</div>
`,
};
