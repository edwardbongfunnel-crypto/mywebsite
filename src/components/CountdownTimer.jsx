import React, { useState, useEffect, useRef } from 'react';
import { formatCountdown } from '../utils/time';

const CountdownTimer = () => {
  const [inputMinutes, setInputMinutes] = useState(5);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  
  const audioContextRef = useRef(null);

  const initAudio = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }
  };

  const playBeep = () => {
    initAudio();
    if (audioContextRef.current) {
      const oscillator = audioContextRef.current.createOscillator();
      const gainNode = audioContextRef.current.createGain();
      
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(880, audioContextRef.current.currentTime); // A5
      
      gainNode.gain.setValueAtTime(0.1, audioContextRef.current.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioContextRef.current.currentTime + 0.5);
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContextRef.current.destination);
      
      oscillator.start();
      oscillator.stop(audioContextRef.current.currentTime + 0.5);
    }
  };

  useEffect(() => {
    let interval = null;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      setIsActive(false);
      setIsFinished(true);
      playBeep();
      // visual indication handled by css class
    }
    
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const handleStart = () => {
    initAudio();
    if (timeLeft === 0) {
      setTimeLeft(inputMinutes * 60);
    }
    setIsActive(true);
    setIsFinished(false);
  };

  const handlePause = () => {
    setIsActive(false);
  };

  const handleReset = () => {
    setIsActive(false);
    setTimeLeft(0);
    setIsFinished(false);
  };

  const handleInputChange = (e) => {
    let val = parseInt(e.target.value, 10);
    if (isNaN(val)) val = 1;
    if (val < 1) val = 1;
    if (val > 180) val = 180;
    setInputMinutes(val);
  };

  return (
    <div className={`countdown-container ${isFinished ? 'finished' : ''}`}>
      <h2 className="section-title">Timer</h2>
      
      <div className="countdown-display">
        {formatCountdown(timeLeft > 0 ? timeLeft : inputMinutes * 60)}
      </div>

      <div className="controls">
        {!isActive && timeLeft === 0 && (
          <div className="input-group">
            <input 
              type="number" 
              min="1" 
              max="180" 
              value={inputMinutes} 
              onChange={handleInputChange} 
            />
            <span className="unit">min</span>
          </div>
        )}

        <div className="button-group">
          {!isActive && timeLeft === 0 && (
            <button className="primary" onClick={handleStart}>Start</button>
          )}
          
          {isActive && (
            <button className="warning" onClick={handlePause}>Pause</button>
          )}
          
          {!isActive && timeLeft > 0 && (
            <button className="primary" onClick={() => setIsActive(true)}>Resume</button>
          )}
          
          {(isActive || timeLeft > 0 || isFinished) && (
            <button className="danger" onClick={handleReset}>Reset</button>
          )}
        </div>
      </div>
      
      {isFinished && <div className="finish-message">Time is up!</div>}
    </div>
  );
};

export default CountdownTimer;
