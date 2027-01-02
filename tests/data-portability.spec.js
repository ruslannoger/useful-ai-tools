const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test('exports all personal data in a versioned JSON backup', async ({ page }) => {
  await page.evaluate(() => {
    localStorage.setItem('useful-ai-tools-favorites-v1', JSON.stringify(['business']));
    localStorage.setItem('useful-ai-tools-custom-templates-v1', JSON.stringify([{
      id: 'custom-test', name: 'My template',
      data: {task:'Plan a launch', audience:'Founders', tone:'Professional', format:'Table', extra:'Be practical'}
    }]));
    localStorage.setItem('useful-ai-tools-generation-history-v1', JSON.stringify([{
      id:'history-test', prompt:'Generated prompt', task:'Plan a launch', audience:'Founders',
      tone:'Professional', format:'Table', extra:'Be practical', createdAt:1700000000000
    }]));
    localStorage.setItem('useful-ai-tools-saved-prompts-v1', JSON.stringify([{
      id:'saved-test', prompt:'Saved prompt', task:'Plan a launch', audience:'Founders',
      tone:'Professional', format:'Table', extra:'Be practical', createdAt:1700000000000
    }]));
  });
  await page.reload();
  const downloadPromise = page.waitForEvent('download');
  await page.locator('#exportDataBtn').click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('useful-ai-tools-backup.json');
  const path = await download.path();
  const fs = require('node:fs/promises');
  const backup = JSON.parse(await fs.readFile(path, 'utf8'));
  expect(backup.app).toBe('Useful AI Tools');
  expect(backup.schemaVersion).toBe(1);
  expect(backup.data.favorites).toEqual(['business']);
  expect(backup.data.customTemplates[0].name).toBe('My template');
  expect(backup.data.history[0].prompt).toBe('Generated prompt');
  expect(backup.data.library[0].prompt).toBe('Saved prompt');
});

test('imports a valid backup and restores personal data', async ({ page }) => {
  const backup = {
    app:'Useful AI Tools', schemaVersion:1, exportedAt:'2027-01-01T00:00:00.000Z',
    data:{
      favorites:['business'],
      customTemplates:[{id:'custom-imported',name:'Imported',data:{task:'Imported task',audience:'Readers',tone:'Friendly',format:'Bullet points',extra:'Keep concise'}}],
      history:[{id:'history-imported',prompt:'Imported prompt',task:'Imported task',audience:'Readers',tone:'Friendly',format:'Bullet points',extra:'Keep concise',createdAt:1700000000000}],
      library:[{id:'saved-imported',prompt:'Saved imported prompt',task:'Saved task',audience:'Readers',tone:'Friendly',format:'Bullet points',extra:'Keep concise',createdAt:1700000000001}]
    }
  };
  await page.locator('#importDataFile').setInputFiles({
    name:'backup.json', mimeType:'application/json', buffer:Buffer.from(JSON.stringify(backup))
  });
  await expect(page.locator('#backupStatus')).toContainText('Backup restored');
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('useful-ai-tools-saved-prompts-v1'))[0].prompt)).toBe('Saved imported prompt');
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('useful-ai-tools-custom-templates-v1'))[0].name)).toBe('Imported');
});

test('rejects invalid backup without overwriting existing browser data', async ({ page }) => {
  await page.evaluate(() => localStorage.setItem('useful-ai-tools-generation-history-v1', JSON.stringify([{id:'keep-me'}])));
  await page.locator('#importDataFile').setInputFiles({
    name:'invalid.json', mimeType:'application/json',
    buffer:Buffer.from(JSON.stringify({app:'Other app',schemaVersion:1,data:{}}))
  });
  await expect(page.locator('#backupStatus')).toContainText('Import failed');
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('useful-ai-tools-generation-history-v1'))[0].id)).toBe('keep-me');
});

test('backup controls are localized in Russian', async ({ page }) => {
  await page.locator('#ruBtn').click();
  await expect(page.locator('#backupHeading')).toHaveText('Резервная копия и восстановление');
  await expect(page.locator('#exportDataBtn')).toHaveText('Экспортировать мои данные');
  await expect(page.locator('#importDataLabel')).toHaveText('Импорт файла резервной копии');
});


test('rejects malformed JSON without changing existing data', async ({ page }) => {
  await page.evaluate(() => localStorage.setItem('useful-ai-tools-saved-prompts-v1', JSON.stringify([{id:'keep-saved'}])));
  await page.locator('#importDataFile').setInputFiles({
    name:'broken.json', mimeType:'application/json', buffer:Buffer.from('{not valid json')
  });
  await expect(page.locator('#backupStatus')).toContainText('Import failed');
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('useful-ai-tools-saved-prompts-v1'))[0].id)).toBe('keep-saved');
});

test('rejects backups larger than 2 MB without changing existing data', async ({ page }) => {
  await page.evaluate(() => localStorage.setItem('useful-ai-tools-favorites-v1', JSON.stringify(['business'])));
  await page.locator('#importDataFile').setInputFiles({
    name:'oversized.json', mimeType:'application/json', buffer:Buffer.alloc(2 * 1024 * 1024 + 1, 32)
  });
  await expect(page.locator('#backupStatus')).toContainText('Import failed');
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('useful-ai-tools-favorites-v1')))).toEqual(['business']);
});

test('applies collection limits and restores imported data after reload', async ({ page }) => {
  const builtInTemplateIds = await page.locator('#templateSelect option').evaluateAll(options => options.map(option => option.value));
  const entry = index => ({
    id:`entry-${index}`, prompt:`Prompt ${index}`, task:'A task', audience:'Readers',
    tone:'Professional', format:'Short summary', extra:'', createdAt:1700000000000 + index
  });
  const backup = {
    app:'Useful AI Tools', schemaVersion:1, exportedAt:'2027-01-01T00:00:00.000Z',
    data:{
      favorites:[...builtInTemplateIds,'unknown-template'],
      customTemplates:Array.from({length:101},(_,index)=>({
        id:`custom-${index}`,name:`Custom ${index}`,
        data:{task:'A task',audience:'Readers',tone:'Professional',format:'Short summary',extra:''}
      })),
      history:Array.from({length:25},(_,index)=>entry(index)),
      library:Array.from({length:105},(_,index)=>entry(index))
    }
  };
  await page.locator('#importDataFile').setInputFiles({
    name:'large-collections.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(backup))
  });
  await expect(page.locator('#backupStatus')).toContainText('Backup restored');
  await page.reload();
  const restored = await page.evaluate(() => ({
    favorites:JSON.parse(localStorage.getItem('useful-ai-tools-favorites-v1')),
    custom:JSON.parse(localStorage.getItem('useful-ai-tools-custom-templates-v1')),
    history:JSON.parse(localStorage.getItem('useful-ai-tools-generation-history-v1')),
    library:JSON.parse(localStorage.getItem('useful-ai-tools-saved-prompts-v1'))
  }));
  expect(restored.favorites).toEqual(builtInTemplateIds);
  expect(restored.custom).toHaveLength(100);
  expect(restored.history).toHaveLength(20);
  expect(restored.library).toHaveLength(100);
  expect(restored.library[99].prompt).toBe('Prompt 99');
});
