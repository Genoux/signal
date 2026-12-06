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
import { createElement, Fragment } from 'react';
import { Description, Primary, Stories, Title } from '@storybook/addon-docs/blocks';
import { signalTheme } from './theme.js';

// The specimen leads so a component is seen the moment its entry opens; the README follows.
const docsPage = () =>
  createElement(Fragment, null, createElement(Title), createElement(Primary), createElement(Stories, { includePrimary: false }), createElement(Description));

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
    docs: { theme: signalTheme, page: docsPage },
    options: { storySort: { order: ['Introduction', 'Showcase', 'Tokens', '*'] } },
  },
};
