import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const themes = ['signal', 'fog'];

// Every story in the built Storybook, read from the index it writes. Docs pages are left out: they show the same
// stories inside Storybook's own chrome.
const index = JSON.parse(readFileSync(join(import.meta.dirname, '..', '..', 'storybook-static', 'index.json'), 'utf8'));
export const stories = Object.values(index.entries)
  .filter((entry) => entry.type === 'story')
  .map(({ id, title, name }) => ({ id, title, name }));

export async function openStory(page, id, { theme }) {
  await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`);
  await page.locator('#storybook-root > *').first().waitFor();
  await page.evaluate(() => document.fonts.ready);
}

// Opens each story in turn and gathers what `measure` returns for it, so a rule can be checked across the whole system.
export async function acrossStories(page, theme, measure) {
  const results = [];
  for (const { id } of stories) {
    await openStory(page, id, { theme });
    results.push(...(await measure(page, id)));
  }
  return results;
}
