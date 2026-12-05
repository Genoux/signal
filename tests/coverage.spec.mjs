import { readFile } from 'node:fs/promises';
import { test, expect } from '@playwright/test';
import { acrossStories } from './support/page.mjs';

// The screenshot, alignment and accessibility suites only see what the stories render, so a class or state that
// components.css defines but no story uses is untested.
const componentsCss = await readFile(new URL('../css/components.css', import.meta.url), 'utf8');
const definedClasses = [
  ...new Set([...componentsCss.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/\.((?:sg|is)-[a-z0-9_-]+)/g)].map((match) => match[1])),
];

test('the stories render every class and state in components.css', async ({ page }) => {
  test.setTimeout(180_000);
  const rendered = new Set(
    await acrossStories(page, 'signal', (story) =>
      story.evaluate(() => [...document.querySelectorAll('#storybook-root [class]')].flatMap((element) => [...element.classList])),
    ),
  );
  expect(definedClasses.filter((className) => !rendered.has(className))).toEqual([]);
});
