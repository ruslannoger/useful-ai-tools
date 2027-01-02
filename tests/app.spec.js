const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }, testInfo) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();

  // Keep the first screen simple; open secondary areas only in tests that exercise them.
  const keepSimple = new Set([
    'primary task entry starts simple and optional details stay collapsed',
    'optional prompt details can be expanded on demand and are localized',
    'home screen puts the real task form first and explains local-only prompt generation',
    'task-first screen fits a narrow mobile viewport without redundant onboarding',
    'template catalog stays collapsed until explicitly opened'
  ]);
  if (!keepSimple.has(testInfo.title)) {
    await page.locator('#templateCatalogSummary').click();
  }
  if (!keepSimple.has(testInfo.title)) {
    await page.locator('#promptOptionsSummary').click();
  }
  if (!keepSimple.has(testInfo.title) && testInfo.title !== 'advanced template controls stay collapsed until requested') {
    await page.locator('#categoryOptionsSummary').click();
    await page.locator('#templateToolsSummary').click();
  }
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
  await expect(page.locator('#status')).toContainText('Request prepared');
});

test('does not generate an empty prompt', async ({ page }) => {
  await page.locator('#generateBtn').click();
  await expect(page.locator('#status')).toContainText('Describe what you need help with first.');
  await expect(page.locator('#result')).toHaveValue('');
});

test('applies a built-in template and generates a prompt', async ({ page }) => {
  await page.locator('#templateSelect').selectOption('resume');
  await page.locator('#generateBtn').click();

  await expect(page.locator('#task')).not.toHaveValue('');
  await expect(page.locator('#result')).toHaveValue(/TASK:/);
});

test('includes professional project and product templates in English and Russian', async ({ page }) => {
  for (const id of ['project', 'budget', 'productbrief', 'roadmap']) {
    await page.locator('#templateSelect').selectOption(id);
    await page.locator('#generateBtn').click();
    await expect(page.locator('#result')).not.toHaveValue('');
  }
  await page.locator('#ruBtn').click();
  await expect(page.locator('.template-card[data-template-id="project"]')).toContainText('План проекта');
  await page.locator('.template-card[data-template-id="productbrief"]').click();
  await page.locator('#generateBtn').click();
  await expect(page.locator('#result')).toHaveValue(/проблему пользователя/i);
});

test('choosing a template opens its optional context and returns focus to the task form', async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 700 });
  await page.locator('.template-card[data-template-id="email"]').click();
  await expect(page.locator('#promptOptions')).toHaveAttribute('open', '');
  await expect(page.locator('#task')).toHaveValue(/professional email/i);
  await expect(page.locator('#audience')).toBeVisible();
  await expect(page.locator('#builderHeading')).toBeInViewport();
  await page.locator('#ruBtn').click();
  await expect(page.locator('#promptOptionsSummary')).toHaveText('Дополнительные настройки (необязательно)');
});

test('renders selectable template cards with title, category and description', async ({ page }) => {
  const card = page.locator('.template-card[data-template-id="business"]');
  await expect(card).toBeVisible();
  await expect(card).toContainText('Business plan');
  await expect(card).toContainText('Business & marketing');
  await expect(card).toContainText('Create a practical business plan');
  await page.locator('.template-card[data-template-id="coding"]').click();
  await expect(page.locator('#templateSelect')).toHaveValue('coding');
  await expect(page.locator('.template-card[data-template-id="coding"]')).toHaveAttribute('aria-pressed', 'true');
});

test('template cards follow category and text filters', async ({ page }) => {
  await page.locator('.category-chip[data-category="technology"]').click();
  await expect(page.locator('.template-card')).toHaveCount(2);
  await page.locator('#templateSearch').fill('data analysis');
  await expect(page.locator('.template-card')).toHaveCount(1);
  await expect(page.locator('.template-card')).toContainText('Data analysis');
});

test('search filters templates without removing options', async ({ page }) => {
  const select = page.locator('#templateSelect');
  await expect(select.locator('option')).toHaveCount(21);

  await page.locator('#templateSearch').fill('resume');
  await expect(select.locator('option[value="resume"]')).toHaveJSProperty('hidden', false);
  await expect(select.locator('option[value="business"]')).toHaveJSProperty('hidden', true);

  await page.locator('#templateSearch').fill('');
  await expect(select.locator('option[value="business"]')).toHaveJSProperty('hidden', false);
});

test('category filter narrows built-in templates and resets to all categories', async ({ page }) => {
  const select = page.locator('#templateSelect');
  await page.locator('.category-chip[data-category="technology"]').click();
  await expect(select.locator('option[value="coding"]')).toHaveJSProperty('hidden', false);
  await expect(select.locator('option[value="business"]')).toHaveJSProperty('hidden', true);
  await page.locator('.category-chip[data-category="all"]').click();
  await expect(select.locator('option[value="business"]')).toHaveJSProperty('hidden', false);
});

test('category filter includes custom templates', async ({ page }) => {
  await page.locator('#task').fill('Prepare a custom plan');
  await page.locator('#customName').fill('My custom plan');
  await page.locator('#saveTemplateBtn').click();
  const customOption = page.locator('#templateSelect option').filter({ hasText: 'My custom plan' });
  await page.locator('.category-chip[data-category="custom"]').click();
  await expect(customOption).toHaveJSProperty('hidden', false);
  await expect(page.locator('#templateSelect option[value="business"]')).toHaveJSProperty('hidden', true);
});

test('category chips expose the active state accessibly', async ({ page }) => {
  const technology = page.locator('.category-chip[data-category="technology"]');
  await technology.click();
  await expect(technology).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.category-chip[data-category="all"]')).toHaveAttribute('aria-pressed', 'false');
});

test('category labels update when switching interface language', async ({ page }) => {
  await page.locator('#ruBtn').click();
  await expect(page.locator('.category-chip[data-category="all"]')).toHaveText('Все категории');
  await expect(page.locator('.template-card[data-template-id="business"]')).toContainText('Бизнес-план');
});

test('search finds templates by task content in either interface language', async ({ page }) => {
  const select = page.locator('#templateSelect');

  await page.locator('#templateSearch').fill('market research');
  await expect(select.locator('option[value="business"]')).toHaveJSProperty('hidden', false);
  await expect(select.locator('option[value="resume"]')).toHaveJSProperty('hidden', true);

  await page.locator('#ruBtn').click();
  await page.locator('#templateSearch').fill('анализ рынка');
  await expect(select.locator('option[value="business"]')).toHaveJSProperty('hidden', false);
});

test('search includes custom template details', async ({ page }) => {
  await page.locator('#task').fill('Prepare a quarterly customer retention analysis');
  await page.locator('#customName').fill('Quarterly review');
  await page.locator('#saveTemplateBtn').click();

  const customOption = page.locator('#templateSelect option').filter({ hasText: 'Quarterly review' });
  await expect(customOption).toHaveCount(1);
  await page.locator('#templateSearch').fill('customer retention');
  await expect(customOption).toHaveJSProperty('hidden', false);
});

test('favorites persist after reload', async ({ page }) => {
  await page.locator('#templateSelect').selectOption('email');
  await page.locator('#favoriteBtn').click();
  await expect(page.locator('#favoriteBtn')).toContainText('Remove from favorites');

  await page.reload();
  await page.locator('#templateCatalogSummary').click();
  await page.locator('#templateToolsSummary').click();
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
  await page.locator('#templateCatalogSummary').click();
  await page.locator('#templateToolsSummary').click();
  await expect(page.locator('#templateSelect option', { hasText: 'Weekly update' })).toHaveCount(1);

  const customValue = await page.locator('#templateSelect option', { hasText: 'Weekly update' }).getAttribute('value');
  await page.locator('#templateSelect').selectOption(customValue);
  await page.locator('#deleteTemplateBtn').click();
  await expect(page.locator('#templateSelect option', { hasText: 'Weekly update' })).toHaveCount(0);
});

test('product sections and builder heading adapt to Russian', async ({ page }) => {
  await expect(page.locator('.brand-lockup')).toBeVisible();
  await expect(page.locator('#builderHeading')).toHaveText('Start with your task');
  await page.locator('#ruBtn').click();
  await expect(page.locator('#builderHeading')).toHaveText('Начните с описания задачи');
  await expect(page.locator('#builderDescription')).toContainText('Напишите своими словами');
});

test('switches interface language to Russian', async ({ page }) => {
  await expect(page.locator('#pageTitle')).toHaveText('AI Request Builder');
  await page.locator('#ruBtn').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.locator('#pageTitle')).toHaveText('Подготовка запросов для ИИ');
  await expect(page.locator('#generateBtn')).toHaveText('Подготовить запрос');
  await expect(page.locator('#taskLabel')).toHaveText('С чем вам нужна помощь?');
  await expect(page.locator('#resultLabel')).toHaveText('Готовый запрос для ИИ-помощника');
  await page.reload();
  await expect(page.locator('#pageTitle')).toHaveText('Подготовка запросов для ИИ');
});

test('main flow uses everyday request language in both locales', async ({ page }) => {
  await expect(page.locator('#generateBtn')).toHaveText('Prepare request');
  await expect(page.locator('#resultLabel')).toHaveText('Ready-to-use request for your AI assistant');
  await expect(page.locator('#copyBtn')).toHaveText('Copy request');
  await page.locator('#ruBtn').click();
  await expect(page.locator('#generateBtn')).toHaveText('Подготовить запрос');
  await expect(page.locator('#resultLabel')).toHaveText('Готовый запрос для ИИ-помощника');
  await expect(page.locator('#copyBtn')).toHaveText('Скопировать запрос');
  await expect(page.locator('#capabilityNote')).toContainText('Инструмент готовит запрос');
});

test('main controls remain usable at a narrow mobile viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/');

  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);

  await page.locator('#task').fill('Plan a simple weekly schedule');
  await page.locator('#generateBtn').click();
  await expect(page.locator('#result')).toHaveValue(/Plan a simple weekly schedule/);
});

test('skip link and primary controls can be reached and activated with the keyboard', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();

  await page.keyboard.press('Enter');
  await expect(page.locator('#mainContent')).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(page.locator('#enBtn')).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(page.locator('#ruBtn')).toBeFocused();

  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
});

test('custom template name input has an explicit accessible label', async ({ page }) => {
  const nameInput = page.getByLabel('Name your custom template');
  await expect(nameInput).toBeVisible();
  await nameInput.fill('Accessible template');
  await expect(nameInput).toHaveValue('Accessible template');

  await page.locator('#ruBtn').click();
  await expect(page.getByLabel('Название пользовательского шаблона')).toBeVisible();
});

test('recovers safely when saved browser data contains invalid JSON', async ({ page }) => {
  await page.evaluate(() => {
    localStorage.setItem('useful-ai-tools-favorites-v1', '{invalid json');
    localStorage.setItem('useful-ai-tools-custom-templates-v1', 'not-json');
  });
  await page.reload();

  await expect(page.locator('#templateSelect option')).toHaveCount(21);
  await expect(page.locator('#templateSelect')).toHaveValue('business');
  await expect(page.locator('#status')).toBeEmpty();
});

test('custom template favorites persist after reload', async ({ page }) => {
  await page.locator('#task').fill('Prepare a monthly report');
  await page.locator('#customName').fill('Monthly report');
  await page.locator('#saveTemplateBtn').click();

  const customValue = await page.locator('#templateSelect').inputValue();
  await page.locator('#favoriteBtn').click();
  await expect(page.locator('#favoriteBtn')).toContainText('Remove from favorites');

  await page.reload();
  await page.locator('#templateCatalogSummary').click();
  await page.locator('#templateToolsSummary').click();
  await page.locator('#favoritesOnly').check();
  await expect(page.locator(`#templateSelect option[value="${customValue}"]`)).toHaveJSProperty('hidden', false);
  await expect(page.locator('#templateSelect option[value="business"]')).toHaveJSProperty('hidden', true);
});

test('language and favorite controls expose their pressed state', async ({ page }) => {
  await page.locator('#templateSelect').selectOption('email');
  await expect(page.locator('#enBtn')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#ruBtn')).toHaveAttribute('aria-pressed', 'false');

  await page.locator('#ruBtn').click();
  await expect(page.locator('#enBtn')).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('#ruBtn')).toHaveAttribute('aria-pressed', 'true');

  await page.locator('#favoriteBtn').click();
  await expect(page.locator('#favoriteBtn')).toHaveAttribute('aria-pressed', 'true');
});

test('skip link is available and targets main content', async ({ page }) => {
  const skipLink = page.locator('.skip-link');
  await expect(skipLink).toHaveAttribute('href', '#mainContent');
  await skipLink.focus();
  await expect(skipLink).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#mainContent')).toBeFocused();
});
test('all form controls have accessible names and status regions are announced', async ({ page }) => {
  for (const label of ['Search examples...','Name your custom template','What do you need help with?','Who is the result for?','Choose the tone','Desired output format','Additional requirements','Ready-to-use request for your AI assistant']) {
    await expect(page.getByLabel(label)).toBeVisible();
  }
  await expect(page.locator('#templateCatalogSummary')).toHaveAccessibleName('Browse examples (optional)');
  for (const selector of ['#enBtn','#ruBtn','#saveTemplateBtn','#deleteTemplateBtn','#generateBtn','#copyBtn','#clearBtn']) {
    await expect(page.locator(selector)).toBeVisible();
  }
  await expect(page.locator('#favoriteBtn')).toHaveAccessibleName(/Add to favorites/);
  await expect(page.locator('#status')).toHaveAttribute('aria-live', 'polite');
  await expect(page.locator('#templateStatus')).toHaveAttribute('aria-live', 'polite');
});

test('favorite state rolls back when browser storage rejects a write', async ({ page }) => {
  await page.locator('#templateSelect').selectOption('email');
  await page.evaluate(() => {
    const originalSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === 'useful-ai-tools-favorites-v1') throw new Error('Storage blocked');
      return originalSetItem.call(this, key, value);
    };
  });
  await page.locator('#favoriteBtn').click();
  await expect(page.locator('#favoriteBtn')).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('#templateStatus')).toContainText('Browser storage is unavailable');
  expect(await page.evaluate(() => localStorage.getItem('useful-ai-tools-favorites-v1'))).toBeNull();
});

test('deleting a custom template rolls back both stored records when a write fails', async ({ page }) => {
  await page.locator('#task').fill('Prepare a rollback test');
  await page.locator('#customName').fill('Rollback template');
  await page.locator('#saveTemplateBtn').click();
  const customValue = await page.locator('#templateSelect').inputValue();
  await page.locator('#favoriteBtn').click();
  await page.evaluate(() => {
    const originalSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === 'useful-ai-tools-favorites-v1') throw new Error('Storage blocked');
      return originalSetItem.call(this, key, value);
    };
  });
  await page.locator('#deleteTemplateBtn').click();
  await expect(page.locator('#templateStatus')).toContainText('Browser storage is unavailable');
  await expect(page.locator('#templateSelect option').filter({ hasText: 'Rollback template' })).toHaveCount(1);
  await page.reload();
  await page.locator('#templateCatalogSummary').click();
  await page.locator('#templateToolsSummary').click();
  await expect(page.locator('#templateSelect option').filter({ hasText: 'Rollback template' })).toHaveCount(1);
  await page.locator('#templateSelect').selectOption(customValue);
  await expect(page.locator('#favoriteBtn')).toHaveAttribute('aria-pressed', 'true');
});


test('template discovery shows result counts and a recoverable empty state', async ({ page }) => {
  await expect(page.locator('#templateCount')).toHaveText('21 examples available');
  await page.locator('#templateSearch').fill('no matching template');
  await expect(page.locator('#templateCount')).toHaveText('0 examples available');
  await expect(page.locator('#templateEmpty')).toBeVisible();
  await expect(page.locator('#resetTemplateFilters')).toBeVisible();
  await page.locator('#resetTemplateFilters').click();
  await expect(page.locator('#templateCount')).toHaveText('21 examples available');
  await expect(page.locator('#templateEmpty')).toBeHidden();
});

test('template result feedback is localized and reset clears category and favorites filters', async ({ page }) => {
  await page.locator('#ruBtn').click();
  await expect(page.locator('#templateCount')).toHaveText('Доступно примеров: 21');
  await page.locator('.category-chip[data-category="technology"]').click();
  await page.locator('#favoritesOnly').check();
  await expect(page.locator('#templateEmpty')).toBeVisible();
  await page.locator('#resetTemplateFilters').click();
  await expect(page.locator('#templateCount')).toHaveText('Доступно примеров: 21');
  await expect(page.locator('.category-chip[data-category="all"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#favoritesOnly')).not.toBeChecked();
});


test('selected template preview follows card selection and language', async ({ page }) => {
  await expect(page.locator('#selectedTemplatePreview')).toBeHidden();
  await expect(page.locator('.template-card.selected')).toHaveCount(0);
  await page.locator('.template-card[data-template-id="coding"]').click();
  await expect(page.locator('#selectedTemplateName')).toHaveText('Debug and explain code');
  await expect(page.locator('#selectedTemplateDescription')).toContainText('Review the code');
  await page.locator('#ruBtn').click();
  await expect(page.locator('#selectedTemplateLabel')).toHaveText('Выбранный пример');
  await expect(page.locator('#selectedTemplateName')).toHaveText('Проверка кода');
});

test('selected template preview remains accurate when selection changes through the accessible select', async ({ page }) => {
  await page.locator('#templateSelect').selectOption('resume');
  await expect(page.locator('#selectedTemplateName')).toHaveText('CV and resume');
  await expect(page.locator('#selectedTemplateDescription')).toContainText('achievement-focused CV');
});


test('generation history persists, restores and can delete entries', async ({ page }) => {
  await page.locator('#task').fill('Prepare a customer onboarding plan');
  await page.locator('#audience').fill('New customers');
  await page.locator('#tone').selectOption('Friendly');
  await page.locator('#generateBtn').click();
  await expect(page.locator('.history-item')).toHaveCount(1);
  await expect(page.locator('.history-item')).toContainText('Prepare a customer onboarding plan');
  await page.reload();
  await expect(page.locator('.history-item')).toHaveCount(1);
  await page.locator('.history-restore').click();
  await expect(page.locator('#task')).toHaveValue('Prepare a customer onboarding plan');
  await expect(page.locator('#audience')).toHaveValue('New customers');
  await expect(page.locator('#tone')).toHaveValue('Friendly');
  await expect(page.locator('#result')).toHaveValue(/Prepare a customer onboarding plan/);
  await page.locator('.history-delete').click();
  await expect(page.locator('.history-item')).toHaveCount(0);
  await expect(page.locator('#historyEmpty')).toBeVisible();
});

test('generation history is localized and can be cleared', async ({ page }) => {
  await page.locator('#task').fill('Create a project plan');
  await page.locator('#generateBtn').click();
  await page.locator('#ruBtn').click();
  await expect(page.locator('#historyHeading')).toHaveText('История запросов');
  await expect(page.locator('#clearHistoryBtn')).toHaveText('Очистить историю');
  await page.locator('#clearHistoryBtn').click();
  await expect(page.locator('#historyEmpty')).toBeVisible();
  await expect(page.locator('#status')).toContainText('История запросов очищена');
});

test('clearing generation history can be undone without losing entries', async ({ page }) => {
  await page.locator('#task').fill('Prepare a project launch checklist');
  await page.locator('#generateBtn').click();
  await page.locator('#task').fill('Draft a customer update');
  await page.locator('#generateBtn').click();
  await page.locator('#ruBtn').click();
  await page.locator('#clearHistoryBtn').click();
  await expect(page.locator('.history-item')).toHaveCount(0);
  await expect(page.locator('#undoClearHistoryBtn')).toHaveText('Отменить очистку');
  await page.locator('#undoClearHistoryBtn').click();
  await expect(page.locator('.history-item')).toHaveCount(2);
  await expect(page.locator('.history-item').first()).toContainText('Draft a customer update');
  await expect(page.locator('.history-item').last()).toContainText('Prepare a project launch checklist');
  await expect(page.locator('#undoClearHistoryBtn')).toBeHidden();
  await expect(page.locator('#status')).toContainText('восстановлена');
});

test('generation history keeps the newest 20 entries', async ({ page }) => {
  await page.evaluate(() => {
    const entries = Array.from({length: 22}, (_, index) => ({
      id: `history-${index}`, prompt: `Prompt ${21 - index}`, task: `Task ${21 - index}`,
      audience: 'General audience', tone: 'Professional', format: 'Step-by-step guide',
      extra: '', createdAt: 1700000000000 + (21 - index)
    }));
    localStorage.setItem('useful-ai-tools-generation-history-v1', JSON.stringify(entries));
  });
  await page.reload();
  await expect(page.locator('.history-item')).toHaveCount(20);
  await expect(page.locator('.history-item').first()).toContainText('Task 21');
  await expect(page.locator('.history-item').last()).toContainText('Task 2');
});


test('saves a generated prompt to the personal library and restores it after reload', async ({ page }) => {
  await page.locator('#task').fill('Create a customer retention strategy');
  await page.locator('#audience').fill('Small business owners');
  await page.locator('#tone').selectOption('Professional');
  await page.locator('#generateBtn').click();
  await page.locator('.history-item [data-action="save"]').click();
  await expect(page.locator('.saved-prompt-item')).toHaveCount(1);
  await expect(page.locator('.saved-prompt-item')).toContainText('Create a customer retention strategy');
  await page.reload();
  await expect(page.locator('.saved-prompt-item')).toHaveCount(1);
  await page.locator('.saved-prompt-item [data-action="restore-saved"]').click();
  await expect(page.locator('#task')).toHaveValue('Create a customer retention strategy');
  await expect(page.locator('#audience')).toHaveValue('Small business owners');
  await expect(page.locator('#result')).toHaveValue(/Create a customer retention strategy/);
  await page.locator('.saved-prompt-item [data-action="remove-saved"]').click();
  await expect(page.locator('.saved-prompt-item')).toHaveCount(0);
  await expect(page.locator('#savedPromptEmpty')).toBeVisible();
});

test('saved prompts remain restorable after they leave the recent generation history', async ({ page }) => {
  await page.locator('#task').fill('Original client response');
  await page.locator('#audience').fill('Customer');
  await page.locator('#generateBtn').click();
  await page.locator('.history-item [data-action="save"]').click();

  for (let index = 1; index <= 20; index += 1) {
    await page.locator('#task').fill(`New task ${index}`);
    await page.locator('#generateBtn').click();
  }

  await expect(page.locator('#historyList')).not.toContainText('Original client response');
  await expect(page.locator('.saved-prompt-item')).toHaveCount(1);
  await page.locator('.saved-prompt-item [data-action="restore-saved"]').click();

  await expect(page.locator('#task')).toHaveValue('Original client response');
  await expect(page.locator('#audience')).toHaveValue('Customer');
  await expect(page.locator('#result')).toHaveValue(/Original client response/);
});

test('prevents duplicate prompts in the personal library and localizes the section', async ({ page }) => {
  await page.locator('#task').fill('Draft a project update');
  await page.locator('#generateBtn').click();
  await page.locator('.history-item [data-action="save"]').click();
  await page.locator('.history-item [data-action="save"]').click();
  await expect(page.locator('.saved-prompt-item')).toHaveCount(1);
  await expect(page.locator('#status')).toContainText('already in your library');
  await page.locator('#ruBtn').click();
  await expect(page.locator('#libraryHeading')).toHaveText('Сохранённые запросы');
  await expect(page.locator('.history-item [data-action="save"]')).toHaveText('В библиотеку');
});


test('generated prompts include a consistent quality and uncertainty framework in English and Russian', async ({ page }) => {
  await page.locator('#task').fill('Compare two project management approaches');
  await page.locator('#generateBtn').click();
  await expect(page.locator('#result')).toHaveValue(/distinguish verified facts from estimates or opinions/);
  await expect(page.locator('#result')).toHaveValue(/Check calculations and internal consistency/);
  await page.locator('#ruBtn').click();
  await page.locator('#generateBtn').click();
  await expect(page.locator('#result')).toHaveValue(/отделяй проверенные факты от оценок и мнений/);
  await expect(page.locator('#result')).toHaveValue(/Проверяй расчёты и внутреннюю согласованность/);
});


test('saved library can search, sort, and edit tags and notes in both languages', async ({ page }) => {
  for (const task of ['Zebra project plan', 'Alpha customer strategy']) {
    await page.locator('#task').fill(task);
    await page.locator('#generateBtn').click();
    const row = page.locator('.history-item').filter({ hasText: task });
    await row.locator('[data-action="save"]').click();
  }
  await expect(page.locator('.saved-prompt-item')).toHaveCount(2);
  await page.locator('#savedPromptSearch').fill('Zebra');
  await expect(page.locator('.saved-prompt-item')).toHaveCount(1);
  await expect(page.locator('.saved-prompt-item')).toContainText('Zebra project plan');
  await page.locator('#savedPromptSearch').fill('');
  await page.locator('#savedPromptSort').selectOption('az');
  await expect(page.locator('.saved-prompt-item').first()).toContainText('Alpha customer strategy');
  await page.locator('.saved-prompt-item').filter({ hasText: 'Alpha customer strategy' }).locator('[data-action="edit-saved"]').click();
  await page.locator('.saved-prompt-editor input').nth(1).fill('work, planning');
  await page.locator('.saved-prompt-editor textarea').fill('Review this next week.');
  await page.locator('.saved-prompt-editor button').first().click();
  await expect(page.locator('.saved-prompt-item').filter({ hasText: 'Alpha customer strategy' })).toContainText('work, planning');
  await page.reload();
  await expect(page.locator('.saved-prompt-item').filter({ hasText: 'Review this next week.' })).toHaveCount(1);
  await page.locator('#ruBtn').click();
  await expect(page.locator('#savedPromptSearch')).toHaveAttribute('placeholder', 'Поиск по сохранённым запросам...');
  await expect(page.locator('.saved-prompt-item').first().locator('[data-action="edit-saved"]')).toHaveText('Изменить детали');
});


test('copies prompts directly from generation history and the saved library', async ({ page }) => {
  await page.addInitScript(() => {
    window.__copiedPrompt = '';
    window.__clipboardFallbackClass = '';
    window.__clipboardFallbackWasPositioned = false;
    Object.defineProperty(window, 'isSecureContext', { configurable: true, value: false });
    document.execCommand = command => {
      if (command !== 'copy') return false;
      const active = document.activeElement;
      window.__copiedPrompt = active?.value || '';
      window.__clipboardFallbackClass = active?.className || '';
      window.__clipboardFallbackWasPositioned = active instanceof HTMLTextAreaElement &&
        getComputedStyle(active).position === 'fixed' &&
        getComputedStyle(active).opacity === '0';
      return true;
    };
  });
  await page.reload();
  await page.locator('#task').fill('Prepare a launch checklist');
  await page.locator('#generateBtn').click();
  const generated = await page.locator('#result').inputValue();
  await page.locator('.history-item [data-action="copy-history"]').click();
  await expect.poll(() => page.evaluate(() => window.__copiedPrompt)).toBe(generated);
  await expect.poll(() => page.evaluate(() => window.__clipboardFallbackClass)).toBe('clipboard-fallback-input');
  await expect.poll(() => page.evaluate(() => window.__clipboardFallbackWasPositioned)).toBe(true);
  await expect(page.locator('.clipboard-fallback-input')).toHaveCount(0);
  await expect(page.locator('#status')).toHaveText('Request copied to clipboard.');
  await page.locator('.history-item [data-action="save"]').click();
  await page.locator('.saved-prompt-item [data-action="copy-saved"]').click();
  await expect.poll(() => page.evaluate(() => window.__copiedPrompt)).toBe(generated);
  await page.locator('#ruBtn').click();
  await expect(page.locator('.saved-prompt-item [data-action="copy-saved"]')).toHaveText('Скопировать запрос');
  await page.locator('.saved-prompt-item [data-action="copy-saved"]').click();
  await expect(page.locator('#status')).toHaveText('Запрос скопирован.');
});


test('removes the clipboard fallback element when copying throws', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'isSecureContext', { configurable: true, value: false });
    document.execCommand = () => { throw new Error('Simulated clipboard failure'); };
  });
  await page.reload();
  await page.locator('#task').fill('Prepare a customer follow-up');
  await page.locator('#generateBtn').click();
  await page.locator('.history-item [data-action="copy-history"]').click();

  await expect(page.locator('#status')).toContainText('Could not copy request');
  await expect(page.locator('.clipboard-fallback-input')).toHaveCount(0);
});

test('saved library filters entries by tag and keeps the filter localized', async ({ page }) => {
  for (const task of ['Prepare a launch plan', 'Review a customer journey']) {
    await page.locator('#task').fill(task);
    await page.locator('#generateBtn').click();
    await page.locator('.history-item').filter({ hasText: task }).locator('[data-action="save"]').click();
  }
  const first = page.locator('.saved-prompt-item').filter({ hasText: 'Prepare a launch plan' });
  await first.locator('[data-action="edit-saved"]').click();
  await first.locator('.saved-prompt-editor input').nth(1).fill('planning, launch');
  await first.locator('.saved-prompt-editor button').first().click();
  const second = page.locator('.saved-prompt-item').filter({ hasText: 'Review a customer journey' });
  await second.locator('[data-action="edit-saved"]').click();
  await second.locator('.saved-prompt-editor input').nth(1).fill('research');
  await second.locator('.saved-prompt-editor button').first().click();
  await page.locator('#savedPromptTagFilter').selectOption('planning');
  await expect(page.locator('.saved-prompt-item')).toHaveCount(1);
  await expect(page.locator('.saved-prompt-item')).toContainText('Prepare a launch plan');
  await page.locator('#ruBtn').click();
  await expect(page.locator('#savedPromptTagFilter')).toHaveAttribute('aria-label', 'Фильтр сохранённых запросов по тегу');
  await expect(page.locator('#savedPromptTagFilter option').first()).toHaveText('Все теги');
  await page.locator('#savedPromptTagFilter').selectOption('');
  await expect(page.locator('.saved-prompt-item')).toHaveCount(2);
});


test('generation history can be searched by task and prompt content in both languages', async ({ page }) => {
  for (const task of ['Prepare a quarterly launch checklist', 'Review customer feedback themes']) {
    await page.locator('#task').fill(task);
    await page.locator('#generateBtn').click();
  }
  await expect(page.locator('.history-item')).toHaveCount(2);
  await page.locator('#historySearch').fill('quarterly launch');
  await expect(page.locator('.history-item')).toHaveCount(1);
  await expect(page.locator('.history-item').first()).toContainText('Prepare a quarterly launch checklist');

  await page.locator('#historySearch').fill('feedback themes');
  await expect(page.locator('.history-item')).toHaveCount(1);
  await expect(page.locator('.history-item').first()).toContainText('Review customer feedback themes');

  await page.locator('#historySearch').fill('no matching history');
  await expect(page.locator('.history-item')).toHaveCount(0);
  await expect(page.locator('#historyNoResults')).toBeVisible();

  await page.locator('#ruBtn').click();
  await expect(page.locator('#historySearch')).toHaveAttribute('placeholder', 'Поиск по истории запросов...');
  await expect(page.locator('#historyNoResults')).toHaveText('В истории запросов нет совпадений.');

  await page.locator('#historySearch').fill('');
  await expect(page.locator('.history-item')).toHaveCount(2);
  await expect(page.locator('#historyNoResults')).toBeHidden();
});


test('decision workflow creates an evidence-aware comparison prompt in English and Russian', async ({ page }) => {
  await page.locator('#templateSelect').selectOption('decision');
  await expect(page.locator('#selectedTemplateName')).toHaveText('Compare options & decide');
  await page.locator('#generateBtn').click();
  await expect(page.locator('#result')).toHaveValue(/comparison matrix/);
  await expect(page.locator('#result')).toHaveValue(/sensitivity check/);
  await expect(page.locator('#result')).toHaveValue(/Do not treat arbitrary numeric scores as objective truth/);

  await page.locator('#ruBtn').click();
  await page.locator('#templateSelect').selectOption('decision');
  await expect(page.locator('#selectedTemplateName')).toHaveText('Сравнить варианты и принять решение');
  await page.locator('#generateBtn').click();
  await expect(page.locator('#result')).toHaveValue(/сравнительную матрицу/);
  await expect(page.locator('#result')).toHaveValue(/проверь чувствительность результата/);
  await expect(page.locator('#result')).toHaveValue(/Не выдавай условные числовые баллы за объективную истину/);
});

test('rejects backup entries with out-of-range timestamps without replacing existing data', async ({ page }) => {
  const existingEntry = {
    id: 'existing-history', prompt: 'Existing safe prompt', task: 'Existing safe task',
    audience: 'General audience', tone: 'Professional', format: 'Step-by-step guide',
    extra: '', createdAt: 1700000000000
  };
  await page.evaluate(entry => {
    localStorage.setItem('useful-ai-tools-generation-history-v1', JSON.stringify([entry]));
  }, existingEntry);
  await page.reload();
  await expect(page.locator('.history-item')).toHaveCount(1);
  await expect(page.locator('.history-item')).toContainText('Existing safe task');

  const invalidEntry = { ...existingEntry, id: 'invalid-history', createdAt: Number.MAX_VALUE };
  const backup = {
    app: 'Useful AI Tools',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    data: { favorites: [], customTemplates: [], history: [invalidEntry], library: [] }
  };
  await page.locator('#importDataFile').setInputFiles({
    name: 'invalid-timestamp-backup.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(backup))
  });

  await expect(page.locator('#backupStatus')).toContainText('Import failed');
  await expect(page.locator('.history-item')).toHaveCount(1);
  await expect(page.locator('.history-item')).toContainText('Existing safe task');
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('useful-ai-tools-generation-history-v1'))[0].id)).toBe('existing-history');
});



test('rejects malformed saved-prompt metadata without replacing the existing library', async ({ page }) => {
  const existingEntry = {
    id: 'existing-library-entry',
    prompt: 'Existing safe prompt',
    task: 'Existing safe task',
    audience: 'General audience',
    tone: 'Professional',
    format: 'Step-by-step guide',
    extra: '',
    title: 'Existing safe item',
    tags: 'safe',
    notes: 'Keep this entry',
    createdAt: 1700000000000
  };
  await page.evaluate(entry => {
    localStorage.setItem('useful-ai-tools-saved-prompts-v1', JSON.stringify([entry]));
  }, existingEntry);
  await page.reload();
  await expect(page.locator('.saved-prompt-item')).toHaveCount(1);

  const invalidEntry = {
    ...existingEntry,
    id: 'malformed-library-entry',
    tags: { category: 'not-a-string' }
  };
  const backup = {
    app: 'Useful AI Tools',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    data: { favorites: [], customTemplates: [], history: [], library: [invalidEntry] }
  };
  await page.locator('#importDataFile').setInputFiles({
    name: 'malformed-library-metadata.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(backup))
  });

  await expect(page.locator('#backupStatus')).toContainText('Import failed');
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('useful-ai-tools-saved-prompts-v1')));
  expect(stored).toHaveLength(1);
  expect(stored[0].id).toBe('existing-library-entry');
  await page.reload();
  await expect(page.locator('.saved-prompt-item')).toContainText('Existing safe item');
});

test('rejects duplicate IDs in a backup collection without overwriting existing data', async ({ page }) => {
  const existingEntry = {
    id: 'preserved-library-entry',
    prompt: 'Preserved prompt',
    task: 'Preserved task',
    audience: 'General audience',
    tone: 'Professional',
    format: 'Step-by-step guide',
    extra: '',
    createdAt: 1700000000000
  };
  await page.evaluate(entry => {
    localStorage.setItem('useful-ai-tools-saved-prompts-v1', JSON.stringify([entry]));
  }, existingEntry);

  const duplicateA = {
    id: 'duplicate-entry',
    prompt: 'First prompt',
    task: 'First task',
    audience: 'General audience',
    tone: 'Professional',
    format: 'Step-by-step guide',
    extra: '',
    createdAt: 1700000000000
  };
  const duplicateB = { ...duplicateA, prompt: 'Second prompt', task: 'Second task' };
  const backup = {
    app: 'Useful AI Tools',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    data: { favorites: [], customTemplates: [], history: [], library: [duplicateA, duplicateB] }
  };
  await page.locator('#importDataFile').setInputFiles({
    name: 'duplicate-library-ids.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(backup))
  });

  await expect(page.locator('#backupStatus')).toContainText('Import failed');
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('useful-ai-tools-saved-prompts-v1')));
  expect(stored).toHaveLength(1);
  expect(stored[0].id).toBe('preserved-library-entry');
});

test('preserves saved prompts whose custom template was deleted before backup', async ({ page }) => {
  const legacyEntry = {
    id: 'legacy-custom-entry',
    prompt: 'Prompt from a deleted custom template',
    task: 'Restore this saved task',
    audience: 'General audience',
    tone: 'Professional',
    format: 'Step-by-step guide',
    extra: '',
    templateId: 'custom-no-longer-present',
    templateName: 'Old custom template',
    createdAt: 1700000000000
  };
  const backup = {
    app: 'Useful AI Tools',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    data: { favorites: [], customTemplates: [], history: [legacyEntry], library: [legacyEntry] }
  };
  await page.locator('#importDataFile').setInputFiles({
    name: 'deleted-custom-template-reference.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(backup))
  });

  await expect(page.locator('#backupStatus')).toContainText('Backup restored');
  const stored = await page.evaluate(() => ({
    history: JSON.parse(localStorage.getItem('useful-ai-tools-generation-history-v1')),
    library: JSON.parse(localStorage.getItem('useful-ai-tools-saved-prompts-v1'))
  }));
  expect(stored.history[0].templateId).toBe('');
  expect(stored.library[0].templateId).toBe('');
  await page.reload();
  await page.locator('.saved-prompt-item [data-action="restore-saved"]').click();
  await expect(page.locator('#task')).toHaveValue('Restore this saved task');
});

test('meeting follow-up workflow builds a structured prompt from notes', async ({ page }) => {
  await page.locator('#meetingNotes').fill('Discussed pilot launch. Alex will confirm the timeline by Friday. Budget approval is still open.');
  await page.locator('#meetingAudience').fill('Project team and client');
  await page.locator('#meetingGoal').fill('Confirm scope and start the pilot');
  await page.locator('#meetingGenerateBtn').click();

  await expect(page.locator('#result')).toHaveValue(/Discussed pilot launch/);
  await expect(page.locator('#result')).toHaveValue(/Project team and client/);
  await expect(page.locator('#result')).toHaveValue(/action-item table/);
  await expect(page.locator('#result')).toHaveValue(/Do not invent decisions, owners, dates or commitments/);
  await expect(page.locator('#meetingWorkflowStatus')).toContainText('Follow-up request created');
  await expect(page.locator('.history-item')).toHaveCount(1);
});

test('meeting follow-up workflow is bilingual and validates empty notes', async ({ page }) => {
  await page.locator('#meetingGenerateBtn').click();
  await expect(page.locator('#meetingWorkflowStatus')).toHaveText('Add your meeting notes first.');
  await expect(page.locator('#meetingNotes')).toBeFocused();

  await page.locator('#ruBtn').click();
  await expect(page.locator('#workflowHeading')).toHaveText('Подготовьте запрос по заметкам встречи');
  await expect(page.locator('#meetingGenerateBtn')).toHaveText('Подготовить запрос для итогов встречи');
  await page.locator('#meetingNotes').fill('Обсудили запуск пилота. Анна уточнит сроки до пятницы.');
  await page.locator('#meetingGenerateBtn').click();
  await expect(page.locator('#result')).toHaveValue(/Обсудили запуск пилота/);
  await expect(page.locator('#result')).toHaveValue(/Не выдумывай решения/);
  await expect(page.locator('#meetingWorkflowStatus')).toContainText('Запрос подготовлен ниже');
});

test('meeting follow-up workflow fits a narrow mobile viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.reload();
  await page.locator('#meetingNotes').fill('Review launch readiness and open risks.');
  await page.locator('#meetingGenerateBtn').click();
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
  await expect(page.locator('#result')).toHaveValue(/Review launch readiness/);
});


test('meeting follow-up can create a prompt without saving meeting content to history', async ({ page }) => {
  await page.locator('#meetingNotes').fill('Confidential acquisition discussion and draft valuation.');
  await page.locator('#meetingPrivateMode').check();
  await page.locator('#meetingGenerateBtn').click();
  await expect(page.locator('#result')).toHaveValue(/Confidential acquisition discussion/);
  await expect(page.locator('#meetingWorkflowStatus')).toContainText('without saving');
  await expect(page.locator('.history-item')).toHaveCount(0);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('useful-ai-tools-generation-history-v1') || '[]'))).toHaveLength(0);
});

test('private meeting prompt option and privacy explanation are localized', async ({ page }) => {
  await page.locator('#ruBtn').click();
  await expect(page.locator('#meetingPrivateModeLabel')).toHaveText('Не сохранять этот запрос в истории запросов');
  await expect(page.locator('#workflowPrivacy')).toHaveText('Заметки остаются в этом браузере. Подготовленный запрос сохраняется в локальной истории запросов. В ИИ-модель ничего не отправляется.');
  await page.locator('#meetingNotes').fill('Конфиденциальное обсуждение условий договора.');
  await page.locator('#meetingPrivateMode').check();
  await page.locator('#meetingGenerateBtn').click();
  await expect(page.locator('#result')).toHaveValue(/Конфиденциальное обсуждение/);
  await expect(page.locator('#meetingWorkflowStatus')).toContainText('без сохранения');
  await expect(page.locator('.history-item')).toHaveCount(0);
});


test('home screen puts the real task form first and explains local-only prompt generation', async ({ page }) => {
  await expect(page.locator('.getting-started')).toHaveCount(0);
  await expect(page.locator('#builderHeading')).toHaveText('Start with your task');
  await expect(page.locator('#task')).toBeVisible();
  await expect(page.locator('#generateBtn')).toBeVisible();
  await expect(page.locator('#capabilityNote')).toContainText('does not send it to an AI model');
  await page.locator('#ruBtn').click();
  await expect(page.locator('#builderHeading')).toHaveText('Начните с описания задачи');
  await expect(page.locator('#taskLabel')).toHaveText('С чем вам нужна помощь?');
  await expect(page.locator('#capabilityNote')).toContainText('не отправляет его в ИИ-модель');
});

test('task-first screen fits a narrow mobile viewport without redundant onboarding', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.reload();
  await expect(page.locator('.getting-started')).toHaveCount(0);
  await expect(page.locator('#task')).toBeVisible();
  const dimensions = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, document: document.documentElement.scrollWidth }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
});


test('manual task entry does not imply a template was selected', async ({ page }) => {
  await expect(page.locator('#selectedTemplatePreview')).toBeHidden();
  await expect(page.locator('#templateCards .template-card.selected')).toHaveCount(0);
  await expect(page.locator('#favoriteBtn')).toBeDisabled();

  await page.locator('#task').fill('Write a customer update');
  await page.locator('#generateBtn').click();

  await expect(page.locator('#historyList .history-item h3').first()).toHaveText('Write a customer update');
  const latest = await page.evaluate(() => JSON.parse(localStorage.getItem('useful-ai-tools-generation-history-v1'))[0]);
  expect(latest.templateId).toBe('');
  expect(latest.templateName).toBe('');
});

test('template catalog stays collapsed until explicitly opened', async ({ page }) => {
  await expect(page.locator('#templateCatalog')).not.toHaveAttribute('open', '');
  await expect(page.locator('#templateCards')).toBeHidden();
  await page.locator('#templateCatalogSummary').click();
  await expect(page.locator('#templateCatalog')).toHaveAttribute('open', '');
  await expect(page.locator('#templateCards')).toBeVisible();
  await expect(page.locator('#templateCount')).toHaveText('21 examples available');
  await page.locator('#ruBtn').click();
  await expect(page.locator('#templateCatalogSummary')).toHaveText('Примеры (необязательно)');
  await expect(page.locator('#templateCatalogSummary')).toHaveAccessibleName('Примеры (необязательно)');
});

test('chosen interface language is remembered after reload', async ({ page }) => {
  await page.locator('#ruBtn').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.locator('#ruBtn')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#builderHeading')).toHaveText('Начните с описания задачи');
  await expect(page.locator('#capabilityNote')).toContainText('не отправляет его в ИИ-модель');
});

test('first visit follows a Russian browser locale when there is no saved preference', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.removeItem('useful-ai-tools-language-v1');
    Object.defineProperty(navigator, 'language', { configurable: true, value: 'ru-RU' });
  });
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.locator('#ruBtn')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#builderHeading')).toHaveText('Начните с описания задачи');
});

test('primary task entry starts simple and optional details stay collapsed', async ({ page }) => {
  await expect(page.locator('#task')).toBeVisible();
  await expect(page.locator('#generateBtn')).toBeVisible();
  await expect(page.locator('#promptOptions')).not.toHaveAttribute('open', '');
  await expect(page.locator('#audience')).toBeHidden();
  await page.locator('#task').fill('Write a polite reply to a customer asking for a refund.');
  await page.locator('#generateBtn').click();
  await expect(page.locator('#result')).toHaveValue(/polite reply to a customer/);
  await expect(page.locator('#status')).toContainText('Request prepared');
});

test('optional prompt details can be expanded on demand and are localized', async ({ page }) => {
  await expect(page.locator('#promptOptions')).not.toHaveAttribute('open', '');
  await page.locator('#promptOptionsSummary').click();
  await expect(page.locator('#audience')).toBeVisible();
  await expect(page.locator('#tone')).toBeVisible();
  await expect(page.locator('#format')).toBeVisible();
  await expect(page.locator('#extra')).toBeVisible();
  await page.locator('#ruBtn').click();
  await expect(page.locator('#promptOptionsSummary')).toHaveText('Дополнительные настройки (необязательно)');
  await expect(page.locator('#builderHeading')).toHaveText('Начните с описания задачи');
});

test('main page presents the task-first builder before templates and optional meeting workflow', async ({ page }) => {
  const order = await page.locator('main > section').evaluateAll(nodes => nodes.map(node => node.className));
  expect(order.indexOf('builder-section')).toBeLessThan(order.indexOf('template-box'));
  expect(order.indexOf('builder-section')).toBeLessThan(order.indexOf('workflow-section'));
  await expect(page.locator('#generateBtn')).toBeVisible();
  await expect(page.locator('#meetingGenerateBtn')).toBeVisible();
  await expect(page.locator('#task')).toBeVisible();
  await expect(page.locator('#promptOptionsSummary')).toContainText('Add optional details');
  await expect(page.locator('.getting-started-steps')).toHaveCount(0);
  await page.setViewportSize({ width: 320, height: 740 });
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
});


test('meeting follow-up remains an optional secondary workflow', async ({ page }) => {
  await expect(page.locator('#meetingNotes')).toBeVisible();
  await expect(page.locator('#builderHeading')).toBeVisible();
  const order = await page.evaluate(() => {
    const builder = document.querySelector('.builder-section');
    const meeting = document.querySelector('.workflow-section');
    return builder.compareDocumentPosition(meeting) & Node.DOCUMENT_POSITION_FOLLOWING;
  });
  expect(order).toBeTruthy();
});

test('advanced template controls stay collapsed until requested', async ({ page }) => {
  await expect(page.locator('.category-options')).not.toHaveAttribute('open', '');
  await expect(page.locator('.template-tools-options')).not.toHaveAttribute('open', '');
  await expect(page.locator('#templateHint')).toBeVisible();
  await page.locator('#categoryOptionsSummary').click();
  await expect(page.locator('.category-options')).toHaveAttribute('open', '');
  await expect(page.locator('.category-chip')).toHaveCount(8);
  await page.locator('#templateToolsSummary').click();
  await expect(page.locator('#favoriteBtn')).toBeVisible();
  await expect(page.locator('#saveTemplateBtn')).toBeVisible();
});


test('saved prompt titles can be edited, searched, sorted and remain after reload', async ({ page }) => {
  await page.locator('#task').fill('Prepare a quarterly business review');
  await page.locator('#generateBtn').click();
  await page.locator('.history-item [data-action="save"]').click();
  const saved = page.locator('.saved-prompt-item').first();
  await saved.locator('[data-action="edit-saved"]').click();
  await saved.locator('.saved-prompt-editor input').first().fill('Q1 leadership review');
  await saved.locator('.saved-prompt-editor button').first().click();
  await expect(saved.locator('h3')).toHaveText('Q1 leadership review');
  await page.locator('#savedPromptSearch').fill('leadership');
  await expect(page.locator('.saved-prompt-item')).toHaveCount(1);
  await page.locator('#savedPromptSearch').fill('');
  await page.locator('#savedPromptSort').selectOption('az');
  await page.reload();
  await expect(page.locator('.saved-prompt-item h3')).toHaveText('Q1 leadership review');
  await page.locator('#ruBtn').click();
  await page.locator('.saved-prompt-item [data-action="edit-saved"]').click();
  await expect(page.locator('.saved-prompt-editor label').first()).toContainText('Название сохранённого запроса');
});



test('rejects oversized backup fields and duplicate record IDs without replacing existing data', async ({ page }) => {
  const existingEntry = {
    id: 'existing-history', prompt: 'Existing safe prompt', task: 'Existing safe task',
    audience: 'General audience', tone: 'Professional', format: 'Step-by-step guide',
    extra: '', createdAt: 1700000000000
  };
  await page.evaluate(entry => {
    localStorage.setItem('useful-ai-tools-generation-history-v1', JSON.stringify([entry]));
  }, existingEntry);
  await page.reload();

  const invalidBackups = [
    {
      app: 'Useful AI Tools', schemaVersion: 1,
      data: { favorites: [], customTemplates: [], history: [{ ...existingEntry, prompt: 'x'.repeat(50001) }], library: [] }
    },
    {
      app: 'Useful AI Tools', schemaVersion: 1,
      data: { favorites: [], customTemplates: [], history: [existingEntry, { ...existingEntry, task: 'Duplicate ID' }], library: [] }
    }
  ];

  for (const [index, backup] of invalidBackups.entries()) {
    await page.locator('#importDataFile').setInputFiles({
      name: `invalid-backup-${index}.json`,
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(backup))
    });
    await expect(page.locator('#backupStatus')).toContainText('Import failed');
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('useful-ai-tools-generation-history-v1'))[0].id)).toBe('existing-history');
  }
  await expect(page.locator('.history-item')).toContainText('Existing safe task');
});

test('rejects backup arrays beyond the supported storage limits', async ({ page }) => {
  const entry = {
    id: 'history-entry', prompt: 'Prompt', task: 'Task', audience: '',
    tone: 'Professional', format: 'Step-by-step guide', extra: '', createdAt: 1700000000000
  };
  const backup = {
    app: 'Useful AI Tools', schemaVersion: 1,
    data: { favorites: [], customTemplates: [], history: Array.from({ length: 21 }, (_, index) => ({ ...entry, id: `history-${index}` })), library: [] }
  };
  await page.locator('#importDataFile').setInputFiles({
    name: 'over-limit-backup.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(backup))
  });
  await expect(page.locator('#backupStatus')).toContainText('Import failed');
  expect(await page.evaluate(() => localStorage.getItem('useful-ai-tools-generation-history-v1'))).toBeNull();
});
