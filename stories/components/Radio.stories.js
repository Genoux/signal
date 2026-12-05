import readme from '../../docs/reference/components/Radio/README.md?raw';
import { docsFrom } from '../support/docs.js';
import { escapeHtml } from '../support/dom.js';

export default {
  title: 'Components/Inputs/Radio',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage">
<fieldset class="sg-choices">
  <legend>summaries</legend>
  <label class="sg-choice"><input class="sg-radio" type="radio" name="sum" checked>after every turn</label>
  <label class="sg-choice"><input class="sg-radio" type="radio" name="sum">when I ask</label>
  <label class="sg-choice"><input class="sg-radio" type="radio" name="sum" disabled>on a schedule</label>
</fieldset>
</div>
`,
};

export const Playground = {
  args: {
    legend: 'summaries',
    options: ['after every turn', 'when I ask', 'on a schedule'],
    chosen: 'after every turn',
    unavailable: 'on a schedule',
  },
  argTypes: {
    options: { control: 'object' },
    chosen: { control: 'text', description: 'The option that is checked.' },
    unavailable: { control: 'text', description: 'An option that is disabled; empty for none.' },
  },
  render: ({ legend, options, chosen, unavailable }) => `
<div class="stage">
<fieldset class="sg-choices">
  <legend>${escapeHtml(legend)}</legend>
  ${options
    .map(
      (option) =>
        `<label class="sg-choice"><input class="sg-radio" type="radio" name="playground-choice"${option === chosen ? ' checked' : ''}${option === unavailable ? ' disabled' : ''}>${escapeHtml(option)}</label>`,
    )
    .join('\n  ')}
</fieldset>
</div>
`,
};
