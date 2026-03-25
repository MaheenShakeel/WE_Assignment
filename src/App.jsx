import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]);

  const updateCount = (newCount) => {
    setHistory([...history, count]); // Push old count to the log
    setCount(newCount);              // Update the active memory
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Counter with History</h1>
      <h2>Current Count: {count}</h2>
      
      <div style={{ gap: '18px', display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '20px' }}>
        <button onClick={() => updateCount(count + 1)}>Increment</button>
        <button onClick={() => updateCount(count - 1)}>Decrement</button>
        <button onClick={() => setCount(0)}>Reset System</button>
      </div>

      <h3>History Log:</h3>
      <ul>
        {history.map((val, index) => (
          <li key={index}>Previous state was: {val}</li>
        ))}
      </ul>
    </div>
  );
}