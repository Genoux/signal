import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { openStory, stories, themes } from './support/page.mjs';

test('every story has a unique id', () => {
  expect(stories.length).toBeGreaterThan(48);
  expect(new Set(stories.map(({ id }) => id)).size).toBe(stories.length);
});

for (const theme of themes) {
  test.describe(`${theme} theme`, () => {
    for (const { id } of stories) {
      test(`${id} matches its screenshot and meets WCAG 2.2 AA`, async ({ page }) => {
        await openStory(page, id, { theme });
        await expect.soft(page.locator('#storybook-root')).toHaveScreenshot(`${theme}/${id}.png`);

        const results = await new AxeBuilder({ page })
          .include('#storybook-root')
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze();
        const summary = results.violations.map(
          (violation) => `${violation.id}: ${violation.help} (${violation.nodes.map((node) => node.target.join(' ')).join(', ')})`,
        );
        expect(summary).toEqual([]);
      });
    }
  });
}
