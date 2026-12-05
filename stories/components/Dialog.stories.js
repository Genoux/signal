import readme from '../../docs/reference/components/Dialog/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Overlays/Dialog',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage flush frame">
  <div class="sg-backdrop"></div>
  <div class="sg-dialog sg-dialog--center sg-dialog--confirm" role="alertdialog" aria-label="Remove project">
    <h3 class="sg-dialog__heading">Remove project</h3>
    <p class="sg-lead">This removes <b>atlas</b> from the sidebar. Its folder stays on laptop.</p>
    <div class="sg-dialog__actions"><button class="sg-btn" type="button">cancel</button><button class="sg-btn sg-btn--danger" type="button">remove project</button></div>
  </div>
</div>
`,
};

// The dialog with a plain title, a lead and a field, drawn in place.
export const Plain = {
  render: () => `
<div class="stage raised">
<div class="sg-dialog static" role="dialog" aria-label="Add a machine">
  <h3 class="sg-dialog__title" style="margin-top: 0">add a machine</h3>
  <p class="sg-lead">The app reaches a machine over ssh. Enter its address.</p>
  <input class="sg-input" type="text" placeholder="user@host" aria-label="Address">
</div>
</div>
`,
};

export const Playground = {
  args: { variant: 'confirm', centered: true, title: 'Remove project', lead: 'This removes the project from the sidebar. Its folder stays on disk.', action: 'remove project' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'confirm'], description: '`confirm` (`--confirm`, always centred) is the one question before a destructive action.' },
    centered: { description: 'Centred in the window (`--center`) rather than under the title bar.', if: { arg: 'variant', eq: 'default' } },
    action: { control: 'text', description: 'Names the action; danger in a confirm dialog, primary otherwise.' },
  },
  render: ({ variant, centered, title, lead, action }) => {
    const confirm = variant === 'confirm';
    return `
<div class="stage flush frame frame--tall">
  <div class="sg-backdrop"></div>
  <div class="${classNames('sg-dialog', (confirm || centered) && 'sg-dialog--center', confirm && 'sg-dialog--confirm')}" role="${confirm ? 'alertdialog' : 'dialog'}" aria-labelledby="playground-dialog-title">
    <h3 class="${confirm ? 'sg-dialog__heading' : 'sg-dialog__title'}" id="playground-dialog-title">${escapeHtml(title)}</h3>
    <p class="sg-lead">${escapeHtml(lead)}</p>
    <div class="sg-dialog__actions"><button class="sg-btn" type="button">cancel</button><button class="${classNames('sg-btn', confirm ? 'sg-btn--danger' : 'sg-btn--primary')}" type="button">${escapeHtml(action)}</button></div>
  </div>
</div>
`;
  },
};
