import {test} from '@playwright/test';
test('Click Methods Practice', async ({page}) =>{
  await page.goto('https://demoqa.com/buttons')
  await page.locator('text=Click Me').click();
  await page.locator('#rightClickBtn').click({button:'right'});
  await page.locator('#doubleClickBtn').dblclick();

  })
  //Programmatic / Conditional Click (Real Scenario)
test('Programmatic / Conditional Click', async ({page}) =>{
  await page.goto('https://the-internet.herokuapp.com/add_remove_elements/');

  const addBtn = page.locator('text=Add Element');

if (await addBtn.isVisible()) {
  await addBtn.click();
}

//Click → Then Remove (Real Logic)

const deleteBtn = page.locator('text=Delete');

if (await deleteBtn.count() > 0) {
  await deleteBtn.first().click();
}

//Click with Force : ✔ Useful when UI overlap issues exist
await page.locator('input[type="checkbox"]').first().click({ force: true });

//Hover then Click :✔ Common menu/submenu scenario
await page.locator('.figure').first().hover();
await page.locator('text=View profile').click();

})

test('Click Methods Practice2', async ({page}) =>{
// Click Using Mouse Coordinates : ✔ Useful when element locators are not stable
await page.goto('https://demoqa.com/buttons');
await page.mouse.click(300, 400);
})

// Click inside iframe (Real)
test('Click inside iframe', async ({page}) =>{
await page.goto('https://the-internet.herokuapp.com/iframe');

const frame = page.frameLocator('#mce_0_ifr');
await frame.locator('body').click();

})