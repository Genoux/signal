import { test, expect } from '@playwright/test';
import { acrossStories, themes } from './support/page.mjs';

// A box at a control's start or end (glyph, keycap, badge, switch) sits as far from that edge as from the control's
// top and bottom. Unequal insets read as misaligned even when each value is on the scale.
const pairs = [
  {
    controls: '.sg-btn, .sg-chip, .sg-status-item, .sg-map-label, .sg-tag--button, .sg-icon-btn, .sg-segmented > button, .sg-menu__item',
    edgeBoxes: 'svg, kbd, .sg-kbd, .sg-badge, .sg-switch',
  },
  { controls: '.sg-banner--float', edgeBoxes: '.sg-banner__actions' },
  { controls: '.sg-section-head--side', edgeBoxes: '.sg-icon-btn' },
  { controls: '.sg-nav__item', edgeBoxes: '.sg-nav__actions > .sg-icon-btn' },
];
const tolerance = 0.5;

for (const theme of themes) {
  test(`${theme}: boxes at a control's edge have equal insets`, async ({ page }) => {
    test.setTimeout(180_000);
    const uneven = await acrossStories(page, theme, async (story, id) => {
      const found = [];
      for (const { controls, edgeBoxes } of pairs) found.push(...(await story.$$eval(
      controls,
      (elements, [boxes, limit]) =>
        elements
          .filter((element) => element.getClientRects().length)
          .flatMap((element) => {
            const rect = element.getBoundingClientRect();
            const style = getComputedStyle(element);
            const inner = {
              top: rect.top + parseFloat(style.borderTopWidth),
              bottom: rect.bottom - parseFloat(style.borderBottomWidth),
              left: rect.left + parseFloat(style.borderLeftWidth),
              right: rect.right - parseFloat(style.borderRightWidth),
            };
            const hasTextBeside = (child, side) => {
              const range = document.createRange();
              range.selectNodeContents(element);
              if (side === 'start') range.setEndBefore(child);
              else range.setStartAfter(child);
              return range.toString().trim() !== '';
            };
            const name = `${element.tagName.toLowerCase()}.${[...element.classList].join('.')} "${element.textContent.trim().slice(0, 20)}"`;
            return [...element.children]
              .filter((child) => child.matches(boxes) && child.getClientRects().length)
              .flatMap((child) => {
                const box = child.getBoundingClientRect();
                const top = box.top - inner.top;
                const bottom = inner.bottom - box.bottom;
                const sides = [
                  ['start', box.left - inner.left],
                  ['end', inner.right - box.right],
                ].filter(([side]) => !hasTextBeside(child, side) && (side === 'start' ? child === element.firstElementChild : child === element.lastElementChild));
                const fmt = (value) => value.toFixed(2);
                return [
                  ...(Math.abs(top - bottom) > limit ? [`${name}: ${child.tagName.toLowerCase()} top ${fmt(top)} bottom ${fmt(bottom)}`] : []),
                  ...sides
                    .filter(([, gap]) => Math.abs(gap - (top + bottom) / 2) > limit)
                    .map(([side, gap]) => `${name}: ${child.tagName.toLowerCase()} ${side} ${fmt(gap)}, top ${fmt(top)}, bottom ${fmt(bottom)}`),
                ];
              });
          }),
      [edgeBoxes, tolerance],
    )).map((problem) => `${id}: ${problem}`));
      return found;
    });
    expect(uneven).toEqual([]);
  });
}
