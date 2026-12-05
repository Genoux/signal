import readme from '../../docs/reference/components/Card/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Cards/Card',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage raised">
<div class="sg-card">
  <span class="sg-card__index">1</span><span class="sg-card__title">Approve the migration</span>
  <span class="sg-card__body"><span class="sg-card__label">atlas</span>It needs your decision before it can continue.</span>
  <div class="sg-card__actions"><button class="sg-btn" type="button">open</button></div>
</div>
</div>
`,
};

export const Playground = {
  args: {
    index: '1',
    title: 'Approve the migration',
    label: 'notes',
    body: 'It needs your decision before it can continue.',
    action: 'open',
  },
  argTypes: {
    index: { control: 'text', description: 'The lead column: the step number.' },
    label: { control: 'text', description: 'A short label before the body; empty for none.' },
    action: { control: 'text', description: 'The button label; empty for no actions.' },
  },
  render: ({ index, title, label, body, action }) => `
<div class="stage raised">
<div class="sg-card">
  <span class="sg-card__index">${escapeHtml(index)}</span><span class="sg-card__title">${escapeHtml(title)}</span>
  <span class="sg-card__body">${label ? `<span class="sg-card__label">${escapeHtml(label)}</span>` : ''}${escapeHtml(body)}</span>
  ${action ? `<div class="sg-card__actions"><button class="sg-btn" type="button">${escapeHtml(action)}</button></div>` : ''}
</div>
</div>
`,
};
