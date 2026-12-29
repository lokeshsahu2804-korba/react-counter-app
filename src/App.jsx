import { useState } from "react";
import "./App.css";

function App() {
  const [counter, setCounter] = useState({
    count: 0,
    history: [0],
  });
  const [step, setStep] = useState("1");
  const stepValue = Number(step);
  const validStep =
    step.trim() !== "" && Number.isSafeInteger(stepValue) && stepValue > 0;

  function updateCount(value) {
    if (!validStep) {
      return;
    }

    setCounter((prev) => {
      const newCount = prev.count + value;

      if (!Number.isSafeInteger(newCount) || newCount < 0) {
        return prev;
      }

      if (newCount === prev.count) {
        return prev;
      }

      return {
        count: newCount,
        history: [...prev.history, newCount].slice(-5),
      };
    });
  }

  function resetCount() {
    setCounter((prev) => {
      if (prev.count === 0) {
        return prev;
      }

      return {
        count: 0,
        history: [...prev.history, 0].slice(-5),
      };
    });
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Counter App</h1>
        <p className="subtitle">A simple React counter</p>

        <div className="count-box">
          <p>Current Count</p>
          <h2>{counter.count}</h2>
        </div>

        <div className="step-box">
          <label htmlFor="step">Step Size</label>
          <input
            id="step"
            type="number"
            min="1"
            step="1"
            value={step}
            onChange={(e) => setStep(e.target.value)}
          />

          {!validStep && (
            <p className="error">Enter a valid positive integer.</p>
          )}
        </div>

        <div className="buttons">
          <button
            onClick={() => updateCount(-stepValue)}
            disabled={counter.count === 0 || !validStep}
          >
            -
          </button>

          <button onClick={() => updateCount(stepValue)} disabled={!validStep}>
            +
          </button>

          <button onClick={resetCount}>Reset</button>
        </div>

        <div className="history">
          <h3>Recent History</h3>

          {counter.history
            .slice()
            .reverse()
            .map((value, index) => (
              <div className="history-item" key={index}>
                <span>{index === 0 ? "Latest" : `Previous ${index}`}</span>
                <span>{value}</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

export default App;
