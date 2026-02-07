import { test, expect } from '@playwright/test';

const auth = require('../auth.json');

// some locators were found using playwright codegen

// log in before each test
  test.beforeEach(async ({ page }) => {
    await page.goto(auth.baseUrl);
    await page.getByRole('textbox', { name: 'username' }).fill(auth.email);
    await page.getByRole('textbox', { name: 'password' }).fill(auth.pass);
    await page.getByRole('button', {name: 'Sign In'}).click();
  });

test('case1', async ({ page }) => {
    // verify that elements exist on page in proper places
    const toDo = page.getByRole('heading', {name: 'To Do'});
    const toDoColumn = toDo.locator('..');
    const impUserAuth = toDoColumn.getByText('Implement user authentication');
    await expect(impUserAuth).toBeVisible();
    const impUserAuthBox = page.getByText('Implement user authenticationAdd login and signup functionalityFeatureHigh')
    const featureTag = impUserAuthBox.getByText('Feature');
    const highPriorityTag = impUserAuthBox.getByText('High Priority');
    await expect(featureTag).toBeVisible();
    await expect(highPriorityTag).toBeVisible();
});

test('case2', async ({ page }) => {
    // verify that elements exist on page in proper places
    const toDo = page.getByRole('heading', {name: 'To Do'});
    const toDoColumn = toDo.locator('..');
    const fixNavBug = toDoColumn.getByText('Fix navigation bug');
    await expect(fixNavBug).toBeVisible();
    const fixNavBugBox = page.getByText('Fix navigation bugMenu does');
    const bugTag = fixNavBugBox.getByText('Bug', { exact: true });
    await expect(bugTag).toBeVisible();
});

test('case3', async ({ page }) => {
    // verify that elements exist on page in proper places
    const inProgress = page.getByRole('heading', {name: 'In Progress'});
    const inProgressColumn = inProgress.locator('..');
    const desSysUp = inProgressColumn.getByText('Design system updates');
    await expect(desSysUp).toBeVisible();
    const desSysUpBox = page.getByText('Design system updatesUpdate');
    const designTag = desSysUpBox.getByText('Design', { exact: true });
    await expect(designTag).toBeVisible();
});

test('case4', async ({ page }) => {
  // click on "Mobile Application"
  await page.getByRole('button', {name: 'Mobile Application'}).click();
  // verify that elements exist on page in proper places
  const toDo = page.getByRole('heading', {name: 'To Do'});
  const toDoColumn = toDo.locator('..');
  const pushNotSys = toDoColumn.getByText('Push notification system');
  await expect(pushNotSys).toBeVisible();
  const pushNotSysBox = page.getByText('Push notification systemImplement push notifications for iOS and');
  const FeatureTag = pushNotSysBox.getByText('Feature');
  await expect(FeatureTag).toBeVisible();
});

test('case5', async ({ page }) => {
  // click on "Mobile Application"
  await page.getByRole('button', {name: 'Mobile Application'}).click();
  // verify that elements exist on page in proper places
  const inProgress = page.getByRole('heading', {name: 'In Progress'});
  const inProgressColumn = inProgress.locator('..');
  const offlineMode = inProgressColumn.getByText('Offline Mode');
  await expect(offlineMode).toBeVisible();
  const offlineModeBox = page.getByText('Offline modeEnable offline');
  const FeatureTag = offlineModeBox.getByText('Feature');
  await expect(FeatureTag).toBeVisible();
  const highPriortiyTag = offlineModeBox.getByText('High Priority');
  await expect(highPriortiyTag).toBeVisible();
});

test('case6', async ({ page }) => {
  // click on "Mobile Application"
  await page.getByRole('button', {name: 'Mobile Application'}).click();
  // verify that elements exist on page in proper places
  const done = page.getByRole('heading', {name: 'Done'});
  const doneColumn = done.locator('..');
  const appIconDes = doneColumn.getByText('App Icon Design');
  await expect(appIconDes).toBeVisible();
  const appIconDesBox = page.getByText('App icon designCreate app');
  const designTag = appIconDesBox.getByText('Design', { exact: true });
  await expect(designTag).toBeVisible();
});
