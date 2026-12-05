import { test, expect } from '@playwright/test';
import { openStory } from './support/page.mjs';

// The FormField story wires the listbox the way an app would (WAI-ARIA APG select-only combobox). These pin the
// contract its README documents.
test('the listbox opens, moves, chooses and closes from the keyboard and the mouse', async ({ page }) => {
  await openStory(page, 'components-inputs-formfield--examples', { theme: 'signal' });
  const button = page.locator('#f-agent');
  const list = page.locator('#f-agent-list');

  await button.focus();
  await page.keyboard.press('ArrowDown');
  await expect(list).toBeVisible();
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await expect(button).toHaveAttribute('aria-activedescendant', 'f-agent-1');

  await page.keyboard.press('ArrowDown');
  await expect(page.locator('#f-agent-2')).toHaveClass(/is-active/);
  await page.keyboard.press('Enter');
  await expect(list).toBeHidden();
  await expect(button).toHaveText('builder');
  await expect(page.locator('#f-agent-2')).toHaveAttribute('aria-selected', 'true');
  await expect(button).toBeFocused();

  await page.keyboard.press('Enter');
  await page.keyboard.press('r');
  await expect(button).toHaveAttribute('aria-activedescendant', 'f-agent-3');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'signal');
  await page.keyboard.press('Escape');
  await expect(list).toBeHidden();
  await expect(button).toHaveText('builder');

  await button.click();
  await page.locator('#f-agent-3').click();
  await expect(button).toHaveText('reviewer');
  await expect(list).toBeHidden();
});
