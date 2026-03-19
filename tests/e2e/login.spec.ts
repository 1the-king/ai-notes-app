import { test, expect } from '@playwright/test';

test('has title and login buttons', async ({ page }) => {
  await page.goto('/login');

  // Expect a title "to contain" a substring.
  await expect(page.getByRole('heading', { name: 'AI Notes' })).toBeVisible();

  // Check for the Sign In button
  await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
  
  // Check for the Sign Up button
  await expect(page.getByRole('button', { name: 'Sign up' })).toBeVisible();
});
