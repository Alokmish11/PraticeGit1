import{test} from '@playwright/test';
test('Press and Press Sequence', async ({page}) =>{
  // await page.goto('https://ultimateqa.com/filling-out-forms/');
  // await page.locator('#et_pb_contact_name_0').fill('Test User');
  // await page.locator('#et_pb_contact_message_0').fill('This is a test message.');

await page.goto('https://google.com');
await page.locator('#APjFqb').pressSequentially('playwright',{delay:100});
await page.locator('#APjFqb').press('ArrowDown+ArrowDown+ArrowDown');
await page.locator('#APjFqb').press('Enter');

})