import React, { useState, useEffect } from 'react';
import Clock from './components/Clock';
import SettingBar from './components/SettingBar';
import CountdownTimer from './components/CountdownTimer';
import { loadSettings, saveSettings } from './utils/storage';
import './index.css';

function App() {
  const [settings, setSettings] = useState(() => {
    return loadSettings({
      timezone: 'Asia/Kuala_Lumpur',
      use12Hour: false,
      theme: 'dark'
    });
  });

  useEffect(() => {
    saveSettings(settings);
    document.documentElement.setAttribute('data-theme', settings.theme);
  }, [settings]);

  return (
    <div className="app-container">
      <header className="app-header">
        <SettingBar settings={settings} onSettingsChange={setSettings} />
      </header>
      
      <main className="app-main">
        <Clock settings={settings} />
      </main>

      <footer className="app-footer">
        <CountdownTimer />
      </footer>
    </div>
  );
}

export default App;
