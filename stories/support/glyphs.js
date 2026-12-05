import { escapeHtml } from './dom.js';

export const statusShapes = {
  run: '<g fill="currentColor"><circle cx="4" cy="2.5" r="1"/><circle cx="8" cy="2.5" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9.5" r="1"/><circle cx="8" cy="9.5" r="1"/></g>',
  wait: '<path d="M6 1 11 6 6 11 1 6Z" fill="currentColor"/>',
  done: '<path d="M2.2 6.4 4.8 9 9.8 3" fill="none" stroke="currentColor" stroke-width="1.5"/>',
  err: '<path d="M3 3l6 6M9 3 3 9" stroke="currentColor" stroke-width="1.5"/>',
  idle: '<circle cx="6" cy="6" r="3.6" fill="none" stroke="currentColor" stroke-width="1.2"/>',
  you: '<circle cx="6" cy="6" r="2.5" fill="currentColor"/>',
};

// A glyph is decorative beside its word; given a label, it stands in for the word.
export const statusGlyph = (tone, label) =>
  `<svg class="sg-icon sg-tone-${tone}" viewBox="0 0 12 12" ${label ? `role="img" aria-label="${escapeHtml(label)}"` : 'aria-hidden="true"'}>${statusShapes[tone]}</svg>`;

export const agentGlyph = '<svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><g stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M6 1.5v9M1.5 6h9M2.8 2.8l6.4 6.4M9.2 2.8 2.8 9.2"/></g></svg>';
export const terminalGlyph = '<svg class="sg-icon" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 3.5 4.5 6 2 8.5M6 9h4" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
