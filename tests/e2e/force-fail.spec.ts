import { test, expect } from '@playwright/test';

test('force fail to see report and trigger Cursor.sh', async ({ page }) => {
  await page.goto('https://google.com');
  expect(1).toBe(2);   // this will always fail → red run + report + Cursor.sh fix
});
