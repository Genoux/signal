import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { openReference, themes } from './support/page.mjs';

const slugOf = (name) => name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

for (const theme of themes) {
  test.describe(`${theme} theme`, () => {
    test.beforeEach(async ({ page }) => {
      await openReference(page, { theme });
    });

    test('every specimen matches its screenshot', async ({ page }) => {
      const specimens = page.locator('.specimen');
      const names = await specimens.locator('header > b').allTextContents();
      expect(names.length).toBeGreaterThan(0);
      expect(new Set(names.map(slugOf)).size, 'specimen names must be unique').toBe(names.length);

      for (const [index, name] of names.entries()) {
        await test.step(name, async () => {
          await expect.soft(specimens.nth(index)).toHaveScreenshot(`${theme}/${slugOf(name)}.png`);
        });
      }
    });

    test('meets WCAG 2.2 AA', async ({ page }) => {
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const summary = results.violations.map(
        (violation) => `${violation.id}: ${violation.help} (${violation.nodes.map((node) => node.target.join(' ')).join(', ')})`,
      );
      expect(summary).toEqual([]);
    });
  });
}
