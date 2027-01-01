(() => {
  const keys = {
    favorites: 'useful-ai-tools-favorites-v1',
    custom: 'useful-ai-tools-custom-templates-v1',
    history: 'useful-ai-tools-generation-history-v1',
    library: 'useful-ai-tools-saved-prompts-v1'
  };
  const presets = ['business','social','learning','coding','resume','email','interview','research','presentation','meeting','marketing','product','customer','translation','data','travel'];
  const tones = ['Professional','Friendly','Creative','Academic','Simple and clear'];
  const formats = ['Step-by-step guide','Detailed explanation','Bullet points','Table','Short summary'];
  const validEntry = item => item && typeof item.id === 'string' && typeof item.prompt === 'string' && item.prompt.length > 0 && typeof item.task === 'string' && typeof item.audience === 'string' && tones.includes(item.tone) && formats.includes(item.format) && typeof item.extra === 'string' && Number.isFinite(item.createdAt);
  const validCustom = item => item && typeof item.id === 'string' && item.id.startsWith('custom-') && typeof item.name === 'string' && item.name.trim().length > 0 && item.name.length <= 50 && item.data && typeof item.data.task === 'string' && item.data.task.trim().length > 0 && typeof item.data.audience === 'string' && tones.includes(item.data.tone) && formats.includes(item.data.format) && typeof item.data.extra === 'string';
  const text = (en, ru) => document.documentElement.lang === 'ru' ? ru : en;
  const status = document.getElementById('backupStatus');
  const exportButton = document.getElementById('exportDataBtn');
  const fileInput = document.getElementById('importDataFile');
  if (!status || !exportButton || !fileInput) return;

  const readArray = key => {
    const raw = localStorage.getItem(key);
    if (raw === null) return [];
    const value = JSON.parse(raw);
    if (!Array.isArray(value)) throw new Error('Invalid stored data');
    return value;
  };
  const makeBackup = () => ({
    app: 'Useful AI Tools',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    data: {
      favorites: readArray(keys.favorites),
      customTemplates: readArray(keys.custom),
      history: readArray(keys.history),
      library: readArray(keys.library)
    }
  });
  const validateBackup = backup => {
    if (!backup || backup.app !== 'Useful AI Tools' || backup.schemaVersion !== 1 || !backup.data) return null;
    const d = backup.data;
    if (!Array.isArray(d.favorites) || !Array.isArray(d.customTemplates) || !Array.isArray(d.history) || !Array.isArray(d.library)) return null;
    if (!d.customTemplates.every(validCustom) || !d.history.every(validEntry) || !d.library.every(validEntry)) return null;
    if (!d.favorites.every(id => typeof id === 'string')) return null;
    const custom = d.customTemplates.slice(0, 100);
    const validIds = new Set([...presets, ...custom.map(item => item.id)]);
    return {
      favorites: [...new Set(d.favorites.filter(id => validIds.has(id)))],
      custom,
      history: d.history.slice(0, 20),
      library: d.library.slice(0, 100)
    };
  };
  const writeBatch = entries => {
    const previous = new Map();
    try {
      for (const [key] of entries) previous.set(key, localStorage.getItem(key));
      for (const [key, value] of entries) localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      for (const [key, value] of previous) {
        try { if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value); } catch (rollbackError) {}
      }
      return false;
    }
  };
  exportButton.addEventListener('click', () => {
    try {
      const backup = makeBackup();
      const blob = new Blob([JSON.stringify(backup, null, 2)], {type: 'application/json'});
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'useful-ai-tools-backup.json';
      document.body.append(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      status.textContent = text('Backup exported. Keep the file somewhere safe.', 'Резервная копия создана. Сохраните файл в надёжном месте.');
    } catch (error) {
      status.textContent = text('Could not read browser data for export.', 'Не удалось прочитать данные браузера для экспорта.');
    }
  });
  fileInput.addEventListener('change', async () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    try {
      if (file.size > 2 * 1024 * 1024) throw new Error('File too large');
      const backup = JSON.parse(await file.text());
      const data = validateBackup(backup);
      if (!data) throw new Error('Unsupported backup');
      const entries = [[keys.favorites, data.favorites], [keys.custom, data.custom], [keys.history, data.history], [keys.library, data.library]];
      if (!writeBatch(entries)) throw new Error('Storage write failed');
      status.textContent = text('Backup restored. Reload the page to refresh all sections.', 'Резервная копия восстановлена. Обновите страницу, чтобы обновить все разделы.');
    } catch (error) {
      status.textContent = text('Import failed. Choose a valid Useful AI Tools backup file.', 'Импорт не выполнен. Выберите корректный файл резервной копии Useful AI Tools.');
    } finally {
      fileInput.value = '';
    }
  });
  document.getElementById('enBtn')?.addEventListener('click', () => {
    document.getElementById('backupHeading').textContent = 'Backup and restore';
    document.getElementById('backupDescription').textContent = 'Export your prompts and settings to a JSON file, or restore them in another browser.';
    document.getElementById('importDataLabel').textContent = 'Import backup file';
    exportButton.textContent = 'Export my data';
  });
  document.getElementById('ruBtn')?.addEventListener('click', () => {
    document.getElementById('backupHeading').textContent = 'Резервная копия и восстановление';
    document.getElementById('backupDescription').textContent = 'Экспортируйте промпты и настройки в JSON-файл или восстановите их в другом браузере.';
    document.getElementById('importDataLabel').textContent = 'Импорт файла резервной копии';
    exportButton.textContent = 'Экспортировать мои данные';
  });
})();