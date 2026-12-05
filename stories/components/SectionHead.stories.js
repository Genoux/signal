import readme from '../../docs/reference/components/SectionHead/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Navigation/SectionHead',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage col rail">
<div class="sg-section-head sg-section-head--wait"><span>needs you</span><span class="sg-section-head__count">2</span></div>
<div class="sg-section-head sg-section-head--err"><span>failed</span><span class="sg-section-head__count">2</span></div>
<div class="sg-section-head"><span>running</span><span class="sg-section-head__count">3</span></div>
<div class="sg-section-head sg-section-head--done"><span>done</span><span class="sg-section-head__count">1</span></div>
<div class="sg-section-head"><span>asleep</span><span class="sg-section-head__count">1</span></div>
<div class="sg-section-head sg-section-head--side"><span>projects</span><span class="sg-section-head__count">2</span><button class="sg-icon-btn" type="button" aria-label="Add project"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6h7M6 2.5v7" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button></div>
</div>
`,
};

export const Playground = {
  args: { label: 'needs you', count: 2, tone: 'wait', side: false, addButton: false },
  argTypes: {
    count: { control: { type: 'number', min: 0 } },
    tone: { control: 'inline-radio', options: ['default', 'wait', 'err', 'done'] },
    side: { description: 'In a sidebar: one 28px row, like a nav row (`--side`).' },
    addButton: { description: 'A trailing icon button at the far end.' },
  },
  render: ({ label, count, tone, side, addButton }) => `
<div class="stage col rail">
<div class="${classNames('sg-section-head', tone !== 'default' && `sg-section-head--${tone}`, side && 'sg-section-head--side')}"><span>${escapeHtml(label)}</span><span class="sg-section-head__count">${escapeHtml(count)}</span>${addButton ? `<button class="sg-icon-btn" type="button" aria-label="Add to ${escapeHtml(label)}"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6h7M6 2.5v7" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button>` : ''}</div>
</div>
`,
};
