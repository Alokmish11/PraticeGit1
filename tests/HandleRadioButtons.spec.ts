import {test, expect} from '@playwright/test';

test('Handle Radio Buttons', async ({page}) =>{
  await page.goto('https://artoftesting.com/samplesiteforselenium');
  const maleRadio = page.locator('#male');
  await maleRadio.check();
  const isChecked = await maleRadio.isChecked();
  console.log(`Male radio button checked: ${isChecked}`);

  await page.locator('#female').check();
  
  await expect(maleRadio).not.toBeChecked();
  await expect(page.locator('#female')).toBeChecked();

})