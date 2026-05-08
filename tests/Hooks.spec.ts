import {test} from '@playwright/test';

test.beforeEach('pratice beforeEach',async ({page}) => {
  console.log('Before Each Hook: Starting a test');
})

test('Hooks Practice Suite 1', async ({page}) => {
  await page.goto('https://saucedemo.com/');
  await page.title().then(title => console.log(`Page title is: ${title}`));
  console.log('End of Test 1');
})

test('Hooks Practice Suite 2', async ({page}) => {
  await page.goto('https://saucedemo.com/');
  await page.title().then(title => console.log(`Page title is: ${title}`));
  console.log('End of Test 2');
})

test('Hooks Practice Suite 3', async ({page}) => {
  await page.goto('https://saucedemo.com/');
  await page.title().then(title => console.log(`Page title is: ${title}`));
  console.log('End of Test 3');
})

test.beforeAll('pratice beforeAll',async ({page}) => {
  console.log('Before All Hook: Starting the test suite');
})

test.describe('Hooks Practice Suite', async () => {

  test.afterEach('pratice afterEach',async ({page}) => {
  console.log('After Each Hook: Finished a test');
})

test('Hooks Practice Suite 4', async ({page, browserName}) => {
  await page.goto('https://saucedemo.com/');
  await page.title().then(title => console.log(`Page title is: ${title}`));
  console.log(`Browser name is: ${browserName}`);
  console.log('End of Test 4');
})

test('Hooks Practice Suite 5', async ({page}) => {
  await page.goto('https://saucedemo.com/');
  await page.title().then(title => console.log(`Page title is: ${title}`));
  console.log('End of Test 5');
})

test('Hooks Practice Suite 6', async ({page}) => {
  await page.goto('https://saucedemo.com/');
  await page.title().then(title => console.log(`Page title is: ${title}`));
  console.log('End of Test 6');
})
})

test('Hooks Practice Suite 7', async ({page}) => {
  await page.goto('https://saucedemo.com/');
  await page.title().then(title => console.log(`Page title is: ${title}`));
  console.log('End of Test 7');
})