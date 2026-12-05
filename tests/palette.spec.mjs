import { test, expect } from '@playwright/test';
import { openStory } from './support/page.mjs';

// The Interactive story wires the palette the way an app would; these pin the contract its README documents.
test('the palette opens, filters, moves, runs and gives focus back', async ({ page }) => {
  await openStory(page, 'components-overlays-commandpalette--interactive', { theme: 'signal' });
  const palette = page.locator('#palette');
  const input = page.locator('#palette-input');
  const opener = page.locator('#palette-open');

  await opener.focus();
  await page.keyboard.press('Control+k');
  await expect(palette).toBeVisible();
  await expect(input).toBeFocused();

  await input.fill('dialog');
  const options = page.locator('#palette-list [role="option"]');
  await expect(options.first()).toHaveClass(/is-active/);
  await expect(options.first().locator('mark')).toHaveText(/dialog/i);
  await expect(input).toHaveAttribute('aria-activedescendant', 'pi-0');

  await page.keyboard.press('ArrowDown');
  await expect(input).toHaveAttribute('aria-activedescendant', 'pi-1');
  await page.keyboard.press('Escape');
  await expect(palette).toBeHidden();
  await expect(opener).toBeFocused();

  await page.keyboard.press('/');
  await expect(palette).toBeVisible();
  await input.fill('zzz');
  await expect(page.locator('#palette-empty')).toHaveText(/Nothing matches “zzz”/);
  await expect(input).toHaveAttribute('aria-expanded', 'false');

  await input.fill('switch theme');
  await page.keyboard.press('Enter');
  await expect(palette).toBeHidden();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'fog');
});
