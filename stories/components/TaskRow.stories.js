import readme from '../../docs/reference/components/TaskRow/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Navigation/TaskRow',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage flush rail">
  <div class="rail-body">
    <div class="sg-group">
      <div class="sg-group__body">
        <div class="sg-row sg-row--task" tabindex="0">
          <span class="sg-checkbox"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.2 6.4 4.8 9 9.8 3" fill="none" stroke="var(--sg-text-on-accent)" stroke-width="1.8"/></svg></span>
          <span class="sg-row__title sg-row__title--clamp">Review the migration before it runs on production</span>
          <span class="sg-row__age"><span class="sg-row__age-value">2h</span><button class="sg-icon-btn sg-row__reveal" type="button" aria-label="Remove task"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.3"/></svg></button></span>
        </div>
        <div class="sg-row sg-row--task is-linked" tabindex="0">
          <span class="sg-checkbox"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.2 6.4 4.8 9 9.8 3" fill="none" stroke="var(--sg-text-on-accent)" stroke-width="1.8"/></svg></span>
          <span class="sg-row__title">Answer the shell question</span>
          <span class="sg-row__age"><span class="sg-row__age-value">5m</span><button class="sg-icon-btn sg-row__reveal" type="button" aria-label="Remove task"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.3"/></svg></button></span>
          <span class="sg-row__meta"><svg class="sg-icon sg-tone-wait" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg>sent to assistant · notes</span>
        </div>
        <div class="sg-row sg-row--task is-done" tabindex="0">
          <span class="sg-checkbox"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.2 6.4 4.8 9 9.8 3" fill="none" stroke="var(--sg-text-on-accent)" stroke-width="1.8"/></svg></span>
          <span class="sg-row__title">Send the landing page copy</span>
          <span class="sg-row__age"><span class="sg-row__age-value">1d</span><button class="sg-icon-btn sg-row__reveal" type="button" aria-label="Remove task"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.3"/></svg></button></span>
        </div>
      </div>
    </div>
  </div>
</div>
`,
};

export const Playground = {
  args: { title: 'Review the migration before it runs', age: '2h', done: false, linked: false, linkedTo: 'sent to assistant · notes', clamp: false, hovered: false },
  argTypes: {
    done: { description: 'Checked and struck through (`.is-done`).' },
    linked: { description: 'Tied to a session that it opens (`.is-linked`), with that session on a meta line.' },
    linkedTo: { control: 'text', description: 'The meta line of a linked task.', if: { arg: 'linked' } },
    clamp: { description: 'Wraps the title to two lines instead of cutting it (`__title--clamp`).' },
    hovered: { description: 'Shows the remove button in place of the age, as on hover (`.is-hovered`).' },
  },
  render: ({ title, age, done, linked, linkedTo, clamp, hovered }) => `
<div class="stage flush rail">
  <div class="rail-body">
    <div class="sg-group">
      <div class="sg-group__body">
        <div class="${classNames('sg-row', 'sg-row--task', linked && 'is-linked', done && 'is-done', hovered && 'is-hovered')}" tabindex="0">
          <span class="sg-checkbox"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.2 6.4 4.8 9 9.8 3" fill="none" stroke="var(--sg-text-on-accent)" stroke-width="1.8"/></svg></span>
          <span class="${classNames('sg-row__title', clamp && 'sg-row__title--clamp')}">${escapeHtml(title)}</span>
          <span class="sg-row__age"><span class="sg-row__age-value">${escapeHtml(age)}</span><button class="sg-icon-btn sg-row__reveal" type="button" aria-label="Remove task"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.3"/></svg></button></span>
          ${linked ? `<span class="sg-row__meta"><svg class="sg-icon sg-tone-wait" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/></svg>${escapeHtml(linkedTo)}</span>` : ''}
        </div>
      </div>
    </div>
  </div>
</div>
`,
};
