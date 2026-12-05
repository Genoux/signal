import readme from '../../docs/reference/components/Table/README.md?raw';
import { docsFrom } from '../support/docs.js';

export default {
  title: 'Components/Cards/Table',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage flush">
  <table class="sg-table">
    <thead><tr><th scope="col">machine</th><th scope="col">address</th><th scope="col" class="sg-table__num">agents</th><th scope="col" class="sg-table__num">latency</th></tr></thead>
    <tbody>
      <tr><td>laptop</td><td class="sg-table__mono">local</td><td class="sg-table__num">5</td><td class="sg-table__num">0 ms</td></tr>
      <tr aria-selected="true"><td>workstation</td><td class="sg-table__mono">dev@workstation.local</td><td class="sg-table__num">2</td><td class="sg-table__num">14 ms</td></tr>
      <tr><td>build-01</td><td class="sg-table__mono">ci@build-01.local</td><td class="sg-table__num">0</td><td class="sg-table__num">31 ms</td></tr>
    </tbody>
  </table>
</div>
`,
};

const machines = [
  { name: 'laptop', address: 'local', agents: 5, latency: '0 ms' },
  { name: 'workstation', address: 'dev@workstation.local', agents: 2, latency: '14 ms' },
  { name: 'build-01', address: 'ci@build-01.local', agents: 0, latency: '31 ms' },
];

export const Playground = {
  args: { selected: 'workstation' },
  argTypes: {
    selected: {
      control: 'inline-radio',
      options: ['none', ...machines.map(({ name }) => name)],
      description: 'The row with aria-selected="true".',
    },
  },
  render: ({ selected }) => `
<div class="stage flush">
  <table class="sg-table">
    <thead><tr><th scope="col">machine</th><th scope="col">address</th><th scope="col" class="sg-table__num">agents</th><th scope="col" class="sg-table__num">latency</th></tr></thead>
    <tbody>
      ${machines
        .map(
          ({ name, address, agents, latency }) =>
            `<tr${name === selected ? ' aria-selected="true"' : ''}><td>${name}</td><td class="sg-table__mono">${address}</td><td class="sg-table__num">${agents}</td><td class="sg-table__num">${latency}</td></tr>`,
        )
        .join('\n      ')}
    </tbody>
  </table>
</div>
`,
};
