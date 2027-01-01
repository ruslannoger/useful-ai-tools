const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test('generates a structured prompt from user input', async ({ page }) => {
  await page.locator('#task').fill('Create a launch plan');
  await page.locator('#audience').fill('Small business owners');
  await page.locator('#extra').fill('Keep the budget under 500 EUR');
  await page.locator('#generateBtn').click();

  const result = page.locator('#result');
  await expect(result).toHaveValue(/Create a launch plan/);
  await expect(result).toHaveValue(/Small business owners/);
  await expect(result).toHaveValue(/Keep the budget under 500 EUR/);
  await expect(page.locator('#status')).toContainText('Prompt generated');
});

test('does not generate an empty prompt', async ({ page }) => {
  await page.locator('#generateBtn').click();
  await expect(page.locator('#status')).toContainText('Please describe your task first.');
  await expect(page.locator('#result')).toHaveValue('');
});

test('applies a built-in template and generates a prompt', async ({ page }) => {
  await page.locator('#templateSelect').selectOption('resume');
  await page.locator('#templateBtn').click();

  await expect(page.locator('#task')).not.toHaveValue('');
  await expect(page.locator('#result')).toHaveValue(/TASK:/);
});

test('search filters templates without removing options', async ({ page }) => {
  const select = page.locator('#templateSelect');
  await expect(select.locator('option')).toHaveCount(16);

  await page.locator('#templateSearch').fill('resume');
  await expect(select.locator('option[value="resume"]')).toHaveJSProperty('hidden', false);
  await expect(select.locator('option[value="business"]')).toHaveJSProperty('hidden', true);

  await page.locator('#templateSearch').fill('');
  await expect(select.locator('option[value="business"]')).toHaveJSProperty('hidden', false);
});

test('favorites persist after reload', async ({ page }) => {
  await page.locator('#templateSelect').selectOption('email');
  await page.locator('#favoriteBtn').click();
  await expect(page.locator('#favoriteBtn')).toContainText('Remove from favorites');

  await page.reload();
  await page.locator('#favoritesOnly').check();
  await expect(page.locator('#templateSelect option[value="email"]')).toHaveJSProperty('hidden', false);
  await expect(page.locator('#templateSelect option[value="business"]')).toHaveJSProperty('hidden', true);
});

test('custom templates persist and can be deleted', async ({ page }) => {
  await page.locator('#task').fill('Prepare a weekly project update');
  await page.locator('#audience').fill('Project stakeholders');
  await page.locator('#customName').fill('Weekly update');
  await page.locator('#saveTemplateBtn').click();

  await expect(page.locator('#templateSelect')).toHaveValue(/^custom-/);
  await page.reload();
  await expect(page.locator('#templateSelect option', { hasText: 'Weekly update' })).toHaveCount(1);

  const customValue = await page.locator('#templateSelect option', { hasText: 'Weekly update' }).getAttribute('value');
  await page.locator('#templateSelect').selectOption(customValue);
  await page.locator('#deleteTemplateBtn').click();
  await expect(page.locator('#templateSelect option', { hasText: 'Weekly update' })).toHaveCount(0);
});

test('switches interface language to Russian', async ({ page }) => {
  await page.locator('#ruBtn').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.locator('#generateBtn')).toHaveText('Создать запрос');
  await expect(page.locator('#taskLabel')).toHaveText('Что должен сделать искусственный интеллект?');
});
