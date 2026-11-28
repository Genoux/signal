import { readFile } from 'node:fs/promises';
import { test, expect } from '@playwright/test';
import { openReference } from './support/page.mjs';

// stylelint keeps raw timings, "all" and keyword curves out of components.css; these check what actually runs.
test.use({ reducedMotion: 'no-preference' });

const componentsCss = await readFile(new URL('../css/components.css', import.meta.url), 'utf8');

test('every transition names its curve', () => {
  const transitions = componentsCss.match(/transition:[^;]*;/g) ?? [];
  const withoutCurve = transitions.filter((declaration) => /var\(--sg-duration-[a-z-]+\)(?!\s*var\(--sg-easing)/.test(declaration));
  expect(transitions.length).toBeGreaterThan(20);
  expect(withoutCurve).toEqual([]);
});

const runningOn = (locator) =>
  locator.evaluate((element) =>
    element.getAnimations().map((animation) => ({
      property: animation.transitionProperty,
      duration: animation.effect.getTiming().duration,
      easing: animation.effect.getTiming().easing,
    })),
  );

test('an opening listbox fades and drops in on the tokens', async ({ page }) => {
  await openReference(page, { theme: 'signal' });
  const tokens = await page.evaluate(() => {
    const style = getComputedStyle(document.documentElement);
    return { base: parseFloat(style.getPropertyValue('--sg-duration-base')), curve: style.getPropertyValue('--sg-easing-standard').trim() };
  });
  await page.locator('#f-agent').click();
  const animations = await runningOn(page.locator('#f-agent-list'));
  expect(animations.map(({ property }) => property).sort()).toEqual(['opacity', 'translate']);
  for (const { duration, easing } of animations) {
    expect(duration).toBe(tokens.base);
    expect(easing.replace(/\s/g, '')).toBe(tokens.curve.replace(/\s/g, ''));
  }
});

test('reduced motion opens the listbox at once', async ({ page }) => {
  await openReference(page, { theme: 'signal' });
  await page.evaluate(() => document.documentElement.setAttribute('data-motion', 'reduce'));
  await page.locator('#f-agent').click();
  expect(await runningOn(page.locator('#f-agent-list'))).toEqual([]);
});
