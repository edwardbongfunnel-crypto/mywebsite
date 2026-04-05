export const saveSettings = (settings) => {
  try {
    localStorage.setItem('clockSettings', JSON.stringify(settings));
  } catch (error) {
    console.error('Failed to save settings:', error);
  }
};

export const loadSettings = (defaultSettings) => {
  try {
    const saved = localStorage.getItem('clockSettings');
    return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
  } catch (error) {
    console.error('Failed to load settings:', error);
    return defaultSettings;
  }
};
