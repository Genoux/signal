import { readFile } from 'node:fs/promises';
import { test, expect } from '@playwright/test';
import { openStory } from './support/page.mjs';

// stylelint keeps raw timings, "all" and keyword curves out of components.css; these check what actually runs.
test.use({ reducedMotion: 'no-preference' });

const componentsCss = await readFile(new URL('../css/components.css', import.meta.url), 'utf8');

test('every transition names its curve', () => {
  const transitions = componentsCss.match(/transition:[^;]*;/g) ?? [];
  const withoutCurve = transitions.filter((declaration) => /var\(--sg-duration-[a-z-]+\)(?!\s*var\(--sg-easing)/.test(declaration));
  expect(transitions.length).toBeGreaterThan(20);
  expect(withoutCurve).toEqual([]);
});

// The build minifies curves ("0.2" becomes ".2"), so compare the numbers in them.
const numbersIn = (curve) => curve.match(/-?\d*\.?\d+/g).map(Number);

const runningOn = (locator) =>
  locator.evaluate((element) =>
    element.getAnimations().map((animation) => ({
      property: animation.transitionProperty,
      duration: animation.effect.getTiming().duration,
      easing: animation.effect.getTiming().easing,
    })),
  );

test('an opening listbox fades and drops in on the tokens', async ({ page }) => {
  await openStory(page, 'components-inputs-formfield--examples', { theme: 'signal' });
  const tokens = await page.evaluate(() => {
    const style = getComputedStyle(document.documentElement);
    // The build minifies times ("140ms" becomes ".14s"), so read the unit.
    const milliseconds = (time) => parseFloat(time) * (/[^m]s$/.test(time.trim()) ? 1000 : 1);
    return { base: milliseconds(style.getPropertyValue('--sg-duration-base')), curve: style.getPropertyValue('--sg-easing-standard').trim() };
  });
  await page.locator('#f-agent').click();
  const animations = await runningOn(page.locator('#f-agent-list'));
  expect(animations.map(({ property }) => property).sort()).toEqual(['opacity', 'translate']);
  for (const { duration, easing } of animations) {
    expect(duration).toBe(tokens.base);
    expect(numbersIn(easing)).toEqual(numbersIn(tokens.curve));
  }
});

test('reduced motion opens the listbox at once', async ({ page }) => {
  await openStory(page, 'components-inputs-formfield--examples', { theme: 'signal' });
  await page.evaluate(() => document.documentElement.setAttribute('data-motion', 'reduce'));
  await page.locator('#f-agent').click();
  expect(await runningOn(page.locator('#f-agent-list'))).toEqual([]);
});
