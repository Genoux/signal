import readme from '../../docs/reference/components/Listbox/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { classNames, escapeHtml, hostOf } from '../support/dom.js';
import { wireListboxes } from '../support/listbox.js';

export default {
  title: 'Components/Inputs/Listbox',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () =>
    hostOf(
      `
<div class="stage col">
  <div class="sg-field">
    <span class="sg-field__label" id="lb-label">agent</span>
    <span class="sg-select"><button type="button" role="combobox" aria-labelledby="lb-label" aria-haspopup="listbox" aria-expanded="true" aria-controls="lb-list" aria-activedescendant="lb-2">builder</button></span>
    <div class="sg-popover sg-listbox" id="lb-list" role="listbox" aria-labelledby="lb-label">
      <div class="sg-listbox__option" id="lb-1" role="option" aria-selected="false">assistant</div>
      <div class="sg-listbox__option is-active" id="lb-2" role="option" aria-selected="true">builder</div>
      <div class="sg-listbox__option" id="lb-3" role="option" aria-selected="false">reviewer</div>
      <div class="sg-listbox__option" id="lb-4" role="option" aria-selected="false" aria-disabled="true">auditor · offline</div>
    </div>
  </div>
</div>
`,
      wireListboxes,
    ),
};

export const Playground = {
  args: {
    label: 'agent',
    options: ['assistant', 'builder', 'reviewer', 'auditor · offline'],
    chosen: 'builder',
    unavailable: 'auditor · offline',
    open: true,
  },
  argTypes: {
    options: { control: 'object' },
    chosen: { control: 'text', description: 'The option with aria-selected, shown on the trigger.' },
    unavailable: { control: 'text', description: 'An option with aria-disabled; empty for none.' },
    open: { description: 'Rendered open; closed, the list is wired and opens on click or keyboard.' },
  },
  render: ({ label, options, chosen, unavailable, open }) => {
    const chosenIndex = options.indexOf(chosen);
    const optionId = (index) => `playground-lb-${index + 1}`;
    return hostOf(
      `
<div class="stage col">
  <div class="sg-field">
    <span class="sg-field__label" id="playground-lb-label">${escapeHtml(label)}</span>
    <span class="sg-select"><button type="button" role="combobox" aria-labelledby="playground-lb-label" aria-haspopup="listbox" aria-expanded="${open}" aria-controls="playground-lb-list"${open && chosenIndex >= 0 ? ` aria-activedescendant="${optionId(chosenIndex)}"` : ''}>${escapeHtml(chosen)}</button></span>
    <div class="sg-popover sg-listbox" id="playground-lb-list" role="listbox" aria-labelledby="playground-lb-label"${open ? '' : ' hidden'}>
      ${options
        .map(
          (option, index) =>
            `<div class="${classNames('sg-listbox__option', open && index === chosenIndex && 'is-active')}" id="${optionId(index)}" role="option" aria-selected="${index === chosenIndex}"${option === unavailable ? ' aria-disabled="true"' : ''}>${escapeHtml(option)}</div>`,
        )
        .join('\n      ')}
    </div>
  </div>
</div>
`,
      wireListboxes,
    );
  },
};
