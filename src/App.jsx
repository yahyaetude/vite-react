import { useState } from "react";

export default function App() {
  const [task, setTask] = useState("");
  const [time, setTime] = useState(0);
  const [message, setMessage] = useState("");

  const startSession = () => {
    if (!task) return;

    setMessage("Stop wasting time. Do it for 5 minutes.");

    let t = 300;
    setTime(t);

    const interval = setInterval(() => {
      t--;
      setTime(t);
      if (t <= 0) clearInterval(interval);
    }, 1000);
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>5 Minute Execution</h1>

      <input
        placeholder="What are you avoiding?"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <br /><br />

      <button onClick={startSession}>
        Start 5 minutes
      </button>

      <p>{message}</p>

      <h2>{time > 0 ? time + " seconds" : ""}</h2>
    </div>
  );
}
