import React, { useState, useEffect } from 'react';
import { formatTime, formatDate, formatDay } from '../utils/time';

const Clock = ({ settings }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  return (
    <div className="clock-container">
      <div className="time">
        {formatTime(time, settings.timezone, settings.use12Hour)}
      </div>
      <div className="date-info">
        <span className="date">{formatDate(time, settings.timezone)}</span>
        <span className="separator">•</span>
        <span className="day">{formatDay(time, settings.timezone)}</span>
      </div>
    </div>
  );
};

export default Clock;
