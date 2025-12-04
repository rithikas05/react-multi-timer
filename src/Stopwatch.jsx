import { useState, useEffect } from "react";
import "./App.css";
export default function Stopwatch() {
  const [stopwatch, setStopwatch] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => setStopwatch((prev) => prev + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const startStopwatch = () => setIsRunning(true);
  const pauseStopwatch = () => setIsRunning(false);
  const resetStopwatch = () => {
    setIsRunning(false);
    setStopwatch(0);
  };

  return (
    <div className="stopwatch-container">
      <h2 className="stopwatch-value">{stopwatch}s</h2>
      <div className="stopwatch-buttons">
        <button className="btn" onClick={startStopwatch}>Start</button>
        <button className="btn" onClick={pauseStopwatch}>Pause</button>
        <button className="btn" onClick={resetStopwatch}>Reset</button>
      </div>
    </div>
  );
}
