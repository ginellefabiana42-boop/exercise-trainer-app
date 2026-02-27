import { useState, useEffect } from "react";

function DurationExercise({ name }) {
  const [time, setTime] = useState(0); // time in millisenconds
  const [running, setRunning] = useState(false);
 
  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 10); // Updating every 10ms
      }, 10);
    } else { 
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [running]);

  // Logic to format time into 00:00:00 (Mins:Secs:MS)
  const formatTime = (time) => {
    let minutes = ("0" + Math.floor((time / 60000) % 60)).slice(-2);
    let seconds = ("0" + Math.floor((time / 1000) % 60)).slice(-2);
    let milliseconds = ("0" + ((time / 10) % 100)).slice(-2);
    return `${minutes}:${seconds}:${milliseconds}`;
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>{name}</h1>
      <p style={{ fontSize: "3rem", fontFamily: "monospace" }}>{formatTime(time)}</p>
      <button onClick={() => setRunning(true)}>Start</button>
      <button onClick={() => setRunning(false)}>Stop</button>
      <button onClick={() => { setTime(0); setRunning(false); }}>Reset</button>
    </div>
  );
}

export default DurationExercise;