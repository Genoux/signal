import readme from '../../docs/reference/components/FormField/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml, hostOf } from '../support/dom.js';
import { wireListboxes } from '../support/listbox.js';

export default {
  title: 'Components/Inputs/FormField',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () =>
    hostOf(
      `
<div class="stage col">
<form class="sg-form" action="#" onsubmit="return false">
<div class="sg-field">
  <label class="sg-field__label" for="f-host">host</label>
  <input class="sg-input" id="f-host" type="text" value="workstation" aria-describedby="f-host-help">
  <span class="sg-field__help" id="f-host-help">The name in ~/.ssh/config.</span>
</div>
<div class="sg-field">
  <label class="sg-field__label" for="f-port">port</label>
  <input class="sg-input" id="f-port" type="text" value="22x" aria-invalid="true" aria-describedby="f-port-error">
  <span class="sg-field__error" id="f-port-error"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.5"/></svg>A port is a number from 1 to 65535.</span>
</div>
<div class="sg-field">
  <span class="sg-field__label" id="f-agent-label">agent</span>
  <div class="listbox-anchor">
    <span class="sg-select"><button type="button" role="combobox" id="f-agent" aria-labelledby="f-agent-label" aria-haspopup="listbox" aria-expanded="false" aria-controls="f-agent-list">assistant</button></span>
    <div class="sg-popover sg-listbox" id="f-agent-list" role="listbox" aria-labelledby="f-agent-label" hidden>
      <div class="sg-listbox__option" id="f-agent-1" role="option" aria-selected="true">assistant</div>
      <div class="sg-listbox__option" id="f-agent-2" role="option" aria-selected="false">builder</div>
      <div class="sg-listbox__option" id="f-agent-3" role="option" aria-selected="false">reviewer</div>
    </div>
  </div>
</div>
<div class="sg-field">
  <label class="sg-field__label" for="f-note">note</label>
  <textarea class="sg-textarea" aria-label="Note" id="f-note" placeholder="what this machine is for"></textarea>
</div>
<div class="sg-field">
  <label class="sg-field__label" for="f-key">key</label>
  <input class="sg-input" id="f-key" type="text" value="stored in the keychain" disabled>
</div>
</form>
</div>
`,
      wireListboxes,
    ),
};

const agentOptions = ['assistant', 'builder', 'reviewer'];

const controlMarkup = {
  input: ({ value, states }) => `<input class="sg-input" id="playground-field" type="text" value="${escapeHtml(value)}"${states}>`,
  textarea: ({ value, states }) => `<textarea class="sg-textarea" id="playground-field"${states}>${escapeHtml(value)}</textarea>`,
  select: ({ states }) =>
    `<span class="sg-select"><select id="playground-field"${states}>${agentOptions.map((option) => `<option>${option}</option>`).join('')}</select></span>`,
  listbox: ({ states }) => `<div class="listbox-anchor">
    <span class="sg-select"><button type="button" role="combobox" id="playground-field" aria-labelledby="playground-field-label" aria-haspopup="listbox" aria-expanded="false" aria-controls="playground-field-list"${states}>${agentOptions[0]}</button></span>
    <div class="sg-popover sg-listbox" id="playground-field-list" role="listbox" aria-labelledby="playground-field-label" hidden>
      ${agentOptions
        .map((option, index) => `<div class="sg-listbox__option" id="playground-field-${index + 1}" role="option" aria-selected="${index === 0}">${option}</div>`)
        .join('\n      ')}
    </div>
  </div>`,
};

export const Playground = {
  args: {
    label: 'port',
    control: 'input',
    value: '22x',
    help: 'The port the server listens on.',
    error: 'A port is a number from 1 to 65535.',
    invalid: true,
    disabled: false,
  },
  argTypes: {
    control: { control: 'inline-radio', options: Object.keys(controlMarkup) },
    value: { control: 'text', description: 'The text of an input or textarea.' },
    help: { control: 'text', description: 'Help under the control, replaced by the error while invalid; empty for none.' },
    error: { control: 'text', description: 'Shown while invalid: how to fix the value.' },
    invalid: { description: 'aria-invalid on the control, with the error.' },
  },
  render: ({ label, control, value, help, error, invalid, disabled }) => {
    const showError = invalid && error;
    const showHelp = help && !showError;
    const describedBy = [showHelp && 'playground-field-help', showError && 'playground-field-error'].filter(Boolean).join(' ');
    const states = `${describedBy ? ` aria-describedby="${describedBy}"` : ''}${invalid ? ' aria-invalid="true"' : ''}${disabled ? ' disabled' : ''}`;
    const labelMarkup =
      control === 'listbox'
        ? `<span class="sg-field__label" id="playground-field-label">${escapeHtml(label)}</span>`
        : `<label class="sg-field__label" for="playground-field">${escapeHtml(label)}</label>`;
    return hostOf(
      `
<div class="stage col">
<form class="sg-form" action="#" onsubmit="return false">
<div class="sg-field">
  ${labelMarkup}
  ${controlMarkup[control]({ value, states })}
  ${showHelp ? `<span class="sg-field__help" id="playground-field-help">${escapeHtml(help)}</span>` : ''}
  ${showError ? `<span class="sg-field__error" id="playground-field-error"><svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.5"/></svg>${escapeHtml(error)}</span>` : ''}
</div>
</form>
</div>
`,
      wireListboxes,
    );
  },
};
