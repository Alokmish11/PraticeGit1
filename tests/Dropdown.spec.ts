import { test, expect } from '@playwright/test';

test('Dropdown using selectOption()', async ({ page }) => {
  await page.goto('https://artoftesting.com/samplesiteforselenium');
  // await page.locator('#testingDropdown').selectOption('Database Testing');
  // await page.locator('#testingDropdown').selectOption({ value: 'Performance' });
  //await page.locator('#testingDropdown').selectOption({ label: 'Manual Testing' });
  //await page.locator('#testingDropdown').selectOption([{ label: 'Manual Testing' }, { value: 'Database' }]);
  await page.locator('#testingDropdown').selectOption('index=3');
});

// Selecting multiple options from a multi-select dropdown
test('Multi-Select Dropdown using selectOption()', async ({ page }) => {
await page.goto('https://demoqa.com/select-menu/');
await page.locator('#cars').selectOption(['volvo', 'saab', 'audi']);
})
