import { addons } from 'storybook/manager-api';
import { signalTheme } from './theme.js';

addons.setConfig({ theme: signalTheme });
