import{expect, test} from "@playwright/test";

test("Drag and Drop test", async ({page}) =>{
  await page.goto("https://demoqa.com/droppable");
  await page.waitForLoadState();
  
  // Approach 1 - Manual way
  // await page.locator('#draggable').hover();
  // await page.mouse.down();
  // await page.getByRole('tabpanel', { name: 'Simple' }).locator('#droppable').hover();
  // await page.mouse.up();
  // await expect(page.getByRole('tabpanel', { name: 'Simple' }).locator('#droppable p')).toHaveText("Dropped!");

  // Approach 2 - Using built in method
  await page.dragAndDrop(page.locator('#draggable'), page.getByRole('tabpanel', { name: 'Simple' }).locator('#droppable'));
  await expect(page.getByRole('tabpanel', { name: 'Simple' }).locator('#droppable p')).toHaveText("Dropped!");

})