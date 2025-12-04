import { useState, useEffect } from "react";
import "./App.css";
export default function Timer() {
  const [timer, setTimer] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (timerRunning && timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    } else if (timer === 0) {
      setTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [timerRunning, timer]);

  const handleTimerChange = (e) => setTimer(Number(e.target.value));
  const startTimer = () => { if (timer > 0) setTimerRunning(true); };
  const pauseTimer = () => setTimerRunning(false);
  const resetTimer = () => { setTimerRunning(false); setTimer(0); };

  return (
    <div className="timer-container">
      <input
        type="number"
        value={timer}
        onChange={handleTimerChange}
        className="timer-input"
        placeholder="Set seconds"
      />
      <h2 className="timer-value">{timer}s</h2>
      <div className="timer-buttons">
        <button className="btn" onClick={startTimer}>Start</button>
        <button className="btn" onClick={pauseTimer}>Pause</button>
        <button className="btn" onClick={resetTimer}>Reset</button>
      </div>
    </div>
  );
}
