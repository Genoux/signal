import readme from '../../docs/reference/components/MapLabel/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Map/MapLabel',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage ground"><div class="map-demo">
<span class="sg-map-label sg-map-label--machine"><b>laptop</b>local · 5 agents <span class="sg-badge">1</span></span>
<span class="sg-map-label sg-map-label--plot"><b>atlas</b>02·08</span>
<span class="sg-map-label sg-map-label--plot is-dragging"><span class="sg-map-label__name">website</span>03·−02</span>
</div></div>
`,
};

export const Playground = {
  args: { variant: 'machine', name: 'laptop', detail: 'local · 5 agents', badge: 1, dragging: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['machine', 'plot'], description: 'A machine (`--machine`) or a project plate (`--plot`).' },
    detail: { control: 'text', description: 'The sub-text: a summary for a machine, a zero-padded coordinate such as 02·08 for a plate.' },
    badge: { control: { type: 'number', min: 0 }, description: 'Sessions waiting on a machine; 0 for none.', if: { arg: 'variant', eq: 'machine' } },
    dragging: { description: 'The plate is being dragged (`.is-dragging`).', if: { arg: 'variant', eq: 'plot' } },
  },
  render: ({ variant, name, detail, badge, dragging }) => {
    const machine = variant === 'machine';
    return `
<div class="stage ground"><div class="map-demo">
<span class="${classNames('sg-map-label', `sg-map-label--${variant}`, !machine && dragging && 'is-dragging')}"><b>${escapeHtml(name)}</b>${escapeHtml(detail)}${machine && badge ? ` <span class="sg-badge">${escapeHtml(badge)}</span>` : ''}</span>
</div></div>
`;
  },
};
