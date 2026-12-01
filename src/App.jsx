import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <main>
      <div className="eyebrow">send_code_to_figma smoke <span className="badge">Vite + React</span></div>
      <h1>A Vite app.<br />A working preview.</h1>
      <p>
        Smoke run <strong id="smoke-run">GitHub fixture (vite branch)</strong>.<br />
        A Vite {import.meta.env.MODE} build of a React single-page app.
      </p>
      <div className="controls">
        <button onClick={() => setCount(count + 1)}>Add one</button>
        <output aria-live="polite">{count}</output>
        <button className="secondary" onClick={() => setCount(0)}>Reset</button>
      </div>
      <p className="foot">Vite + React fixture · npm dependencies · Vite dev server</p>
    </main>
  );
}
