import '@fontsource/instrument-sans/400.css';
import '@fontsource/instrument-sans/500.css';
import '@fontsource/instrument-sans/600.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import '../css/signal.css';
import '../css/extensions/overview.css';
import '../css/extensions/terminal.css';
import '../css/components.css';
import '../stories/stage.css';
import '../stories/storybook.css';
import { signalTheme } from './theme.js';

const withTheme = (story, { globals }) => {
  document.documentElement.setAttribute('data-theme', globals.theme);
  return story();
};

export default {
  decorators: [withTheme],
  globalTypes: {
    theme: {
      description: 'Signal theme',
      toolbar: { title: 'Theme', icon: 'mirror', items: [{ value: 'signal', title: 'Signal (dark)' }, { value: 'fog', title: 'Fog (light)' }], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'signal' },
  parameters: {
    layout: 'fullscreen',
    backgrounds: { disable: true },
    docs: { theme: signalTheme },
    options: { storySort: { order: ['Introduction', 'Showcase', 'Tokens', '*'] } },
  },
};
