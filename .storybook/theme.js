import { create } from 'storybook/theming';
import tokens from '../tokens/signal.tokens.json';

// Storybook's own chrome cannot read CSS custom properties, so it takes Signal's dark values from the token source.
const resolve = (path) => {
  const value = path.split('.').reduce((node, key) => node[key], tokens).$value;
  return typeof value === 'string' && value.startsWith('{') ? resolve(value.slice(1, -1)) : value;
};
const colour = (path) => resolve(`color.${path}`).hex;
const family = (path) => resolve(`font.family.${path}`).map((name) => (name.includes(' ') ? `"${name}"` : name)).join(', ');

export const signalTheme = create({
  base: 'dark',
  brandTitle: 'Signal',
  colorPrimary: colour('base.accent'),
  colorSecondary: colour('base.accent'),
  appBg: colour('base.panel'),
  appContentBg: colour('base.bg'),
  appPreviewBg: colour('base.bg'),
  appBorderColor: colour('base.line'),
  appBorderRadius: resolve('radius.md').value,
  fontBase: family('sans'),
  fontCode: family('mono'),
  textColor: colour('base.fg'),
  textMutedColor: colour('base.dim'),
  textInverseColor: colour('base.bg'),
  barBg: colour('base.panel'),
  barTextColor: colour('base.dim'),
  barSelectedColor: colour('base.accent'),
  barHoverColor: colour('base.fg'),
  inputBg: colour('base.side'),
  inputBorder: colour('base.line2'),
  inputTextColor: colour('base.fg'),
  inputBorderRadius: resolve('radius.md').value,
});
