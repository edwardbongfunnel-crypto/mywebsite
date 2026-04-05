import React from 'react';

const TIMEZONES = [
  { value: 'Asia/Kuala_Lumpur', label: 'Kuala Lumpur (MYT)' },
  { value: 'UTC', label: 'UTC' },
  { value: 'Asia/Tokyo', label: 'Tokyo (JST)' },
  { value: 'America/Los_Angeles', label: 'Los Angeles (PT)' },
];

const SettingBar = ({ settings, onSettingsChange }) => {
  const handleChange = (key, value) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  return (
    <div className="setting-bar">
      <div className="setting-group">
        <label htmlFor="timezone">Timezone</label>
        <select
          id="timezone"
          value={settings.timezone}
          onChange={(e) => handleChange('timezone', e.target.value)}
        >
          {TIMEZONES.map((tz) => (
            <option key={tz.value} value={tz.value}>
              {tz.label}
            </option>
          ))}
        </select>
      </div>

      <div className="setting-group">
        <label htmlFor="format">Format</label>
        <button
          className="toggle-btn"
          id="format"
          onClick={() => handleChange('use12Hour', !settings.use12Hour)}
        >
          {settings.use12Hour ? '12-Hour' : '24-Hour'}
        </button>
      </div>

      <div className="setting-group">
        <label htmlFor="theme">Theme</label>
        <button
          className="toggle-btn"
          id="theme"
          onClick={() => handleChange('theme', settings.theme === 'dark' ? 'light' : 'dark')}
        >
          {settings.theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
        </button>
      </div>
    </div>
  );
};

export default SettingBar;
