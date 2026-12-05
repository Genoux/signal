import readme from '../../docs/reference/components/OverviewHUD/README.md?raw';
import { docsFrom } from '../support/docs.js';

export default {
  title: 'Components/Map/OverviewHUD',
  tags: ['autodocs'],
  parameters: docsFrom(readme),
};

export const Examples = {
  render: () => `
<div class="stage ground" data-theme="signal">
  <div class="sg-minimap"><div class="sg-minimap__head"><span>minimap</span><span>5 machines</span></div><canvas width="352" height="216"></canvas></div>
  <span class="sg-edge-marker" style="position: static; transform: none"><span>2 waiting</span></span>
  <span class="sg-edge-marker sg-edge-marker--err" style="position: static; transform: none"><span>1 failed</span></span>
</div>
`,
};
