import { test, expect } from '@playwright/test';
import { openReference, themes } from './support/page.mjs';
import { measureCentring } from './support/alignment.mjs';

// Fixed-height controls that centre a mono label. A new one belongs here and in the centring rule in components.css.
const monoControls = [
  '.sg-btn',
  '.sg-chip',
  '.sg-tab',
  '.sg-tag',
  '.sg-segmented > button',
  '.sg-segmented > output',
  '.sg-status-item',
  '.sg-callout',
  '.sg-edge-marker',
];
const tolerance = 0.5;

for (const theme of themes) {
  test(`${theme}: labels, glyphs and keycaps line up in their control`, async ({ page }) => {
    await openReference(page, { theme });
    const measurements = await measureCentring(page, monoControls.join(', '));
    expect(measurements.length).toBeGreaterThan(monoControls.length);

    const offCentre = measurements.flatMap(({ name, label, glyphs, keycapBaselineGap }) => [
      ...(label !== null && Math.abs(label) > tolerance ? [`${name}: label ${label}px`] : []),
      ...(keycapBaselineGap !== null && Math.abs(keycapBaselineGap) > tolerance ? [`${name}: keycap baseline ${keycapBaselineGap}px from the label's`] : []),
      ...glyphs.filter(({ offset }) => Math.abs(offset) > tolerance).map(({ glyph, offset }) => `${name}: ${glyph} ${offset}px`),
    ]);
    expect(offCentre).toEqual([]);
  });
}
