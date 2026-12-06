import readme from '../../docs/reference/components/Card/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Cards/Card',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

const card = ({ title, meta, body, secondary, primary }) => `
<article class="sg-card">
  <div class="sg-card__head"><span class="sg-card__title">${escapeHtml(title)}</span>${meta ? `<span class="sg-card__meta">${escapeHtml(meta)}</span>` : ''}</div>
  <p class="sg-card__body">${escapeHtml(body)}</p>
  ${secondary || primary ? `<div class="sg-card__actions">${secondary ? `<button class="sg-btn" type="button">${escapeHtml(secondary)}</button>` : ''}${primary ? `<button class="sg-btn sg-btn--primary" type="button">${escapeHtml(primary)}</button>` : ''}</div>` : ''}
</article>`;

export const Examples = {
  render: () => `
<div class="stage col rail">
${card({ title: 'Weekly backup', meta: '2h ago', body: 'Saved 1,284 files to the archive drive. The next run is on Monday.', secondary: 'view log', primary: 'open archive' })}
${card({ title: 'Storage almost full', meta: '92%', body: 'Old exports take most of the space.' })}
</div>
`,
};

export const Playground = {
  args: { title: 'Weekly backup', meta: '2h ago', body: 'Saved 1,284 files to the archive drive.', secondary: 'view log', primary: 'open archive' },
  argTypes: {
    meta: { control: 'text', description: 'A short fact at the head’s end (an age, a count); empty for none.' },
    secondary: { control: 'text', description: 'A plain button; empty for none.' },
    primary: { control: 'text', description: 'The primary button, last; empty for none.' },
  },
  render: (args) => `
<div class="stage col rail">${card(args)}
</div>
`,
};
