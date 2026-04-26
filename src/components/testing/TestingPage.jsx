import { useEffect, useState } from "react";

// This component is responsible for teaching basic React hooks in one page.
// The examples are hidden first and only shown when the user clicks each hook title.
function TestingPage() {
  // useState stores if each hook section is visible or hidden.
  const [showUseStateExample, setShowUseStateExample] = useState(false);
  const [showUseEffectExample, setShowUseEffectExample] = useState(false);

  // useState example values: counter and its current value.
  const [count, setCount] = useState(0);

  // useEffect example values: name input and greeting output.
  const [name, setName] = useState("");
  const [greeting, setGreeting] = useState("Type a name to see useEffect update this text.");

  // useEffect runs whenever "name" changes and updates greeting text.
  useEffect(() => {
    if (!name.trim()) {
      setGreeting("Type a name to see useEffect update this text.");
      return;
    }

    setGreeting(`Hello, ${name.trim()}! useEffect detected your input change.`);
  }, [name]);

  return (
    <section className="testing-page">
      <h1 className="testing-page-title">Testing Page</h1>
      <p className="testing-page-description">
        Click a hook title to reveal a simple live example.
      </p>

      <article className="hook-card">
        <button
          type="button"
          className="hook-title-button"
          onClick={() => setShowUseStateExample((current) => !current)}
        >
          useState Hook
        </button>

        {showUseStateExample && (
          <div className="hook-content">
            <p className="hook-note">
              useState stores values inside a component and updates the UI when the value changes.
            </p>
            <p className="hook-result">Count: {count}</p>

            <div className="hook-actions">
              <button
                type="button"
                className="primary-button"
                onClick={() => setCount((current) => current + 1)}
              >
                Increase
              </button>
              <button type="button" className="secondary-button" onClick={() => setCount(0)}>
                Reset
              </button>
            </div>
          </div>
        )}
      </article>

      <article className="hook-card">
        <button
          type="button"
          className="hook-title-button"
          onClick={() => setShowUseEffectExample((current) => !current)}
        >
          useEffect Hook
        </button>

        {showUseEffectExample && (
          <div className="hook-content">
            <p className="hook-note">
              useEffect runs side effects. Here, it watches the input value and updates greeting
              text.
            </p>

            <label className="form-label" htmlFor="name-input">
              Your Name
            </label>
            <input
              id="name-input"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Type your name"
            />

            <p className="hook-result">{greeting}</p>
          </div>
        )}
      </article>
    </section>
  );
}

export default TestingPage;
