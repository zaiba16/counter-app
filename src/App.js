import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [auto, setAuto] = useState(false);
  const [dark, setDark] = useState(false);

  // Auto increment
  useEffect(() => {
    let interval;
    if (auto) {
      interval = setInterval(() => {
        setCount((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [auto]);

  // Dark mode
  useEffect(() => {
    document.body.className = dark ? "dark" : "";
  }, [dark]);

  return (
    <div className="container">
      <div className="card">
        <h1>Simple Counter</h1>

        <h2>{count}</h2>

        {/* Main Buttons */}
        <div>
          <button onClick={() => setCount(count > 0 ? count - 1 : 0)}>-</button>
          <button onClick={() => setCount(0)}>Reset</button>
          <button onClick={() => setCount(count + 1)}>+</button>
        </div>

        {/* Extra Features */}
        <div>
          <button onClick={() => setAuto(!auto)}>
            {auto ? "Stop Auto" : "Auto Count"}
          </button>

          <button onClick={() => setDark(!dark)}>
            {dark ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default App;