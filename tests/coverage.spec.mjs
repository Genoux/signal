import { readFile } from 'node:fs/promises';
import { test, expect } from '@playwright/test';
import { openReference } from './support/page.mjs';

// The screenshot, alignment and accessibility suites only see what index.html renders, so a class or state that
// components.css defines but the page never uses is untested.
const componentsCss = await readFile(new URL('../css/components.css', import.meta.url), 'utf8');
const definedClasses = [
  ...new Set([...componentsCss.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/\.((?:sg|is)-[a-z0-9_-]+)/g)].map((match) => match[1])),
];

test('the reference page renders every class and state in components.css', async ({ page }) => {
  await openReference(page, { theme: 'signal' });
  const unrendered = await page.evaluate(
    (classNames) => classNames.filter((className) => !document.querySelector(`.${CSS.escape(className)}`)),
    definedClasses,
  );
  expect(unrendered).toEqual([]);
});
