import { createContext, useContext, useEffect, useRef, useState } from "react";

// This context is used for the useContext demo.
// It lets child components read shared data without passing props manually.
// createContext creates a "shared data channel" for a component tree.
const DemoThemeContext = createContext({
  mode: "Light",
  toggleMode: () => {}
});

// This child component reads values from context directly.
// It demonstrates how useContext can avoid "prop drilling".
function ThemePreviewCard() {
  // useContext subscribes to the nearest DemoThemeContext.Provider value.
  // When provider value changes, this child re-renders with the new data.
  const { mode } = useContext(DemoThemeContext);

  return (
    <div className="hook-context-preview">
      <p className="hook-note">
        Child component reading from context: <strong>{mode} Mode</strong>
      </p>
    </div>
  );
}

// This component is responsible for teaching basic React hooks in one page.
// The examples are hidden first and only shown when the user clicks each hook title.
function TestingPage() {
  // useState stores if each hook section is visible or hidden.
  const [showUseStateExample, setShowUseStateExample] = useState(false);
  const [showUseEffectExample, setShowUseEffectExample] = useState(false);
  const [showUseRefExample, setShowUseRefExample] = useState(false);
  const [showUseContextExample, setShowUseContextExample] = useState(false);

  // useState example values: counter and its current value.
  const [count, setCount] = useState(0);

  // useEffect example values: name input and greeting output.
  const [name, setName] = useState("");
  const [greeting, setGreeting] = useState("Type a name to see useEffect update this text.");

  // useRef example value: a direct reference to an input element in the DOM.
  // useRef returns an object like { current: ... } that persists between renders.
  // Updating ref.current does not trigger a re-render, unlike useState.
  // This is useful for focus, scroll, or reading DOM values directly.
  const noteInputRef = useRef(null);

  // useState example value for useRef section.
  const [note, setNote] = useState("");
  const [isNoteFocused, setIsNoteFocused] = useState(false);

  // useContext example value: a shared mode string.
  // This state is placed in a Provider so nested components can read it.
  const [mode, setMode] = useState("Light");

  // useEffect runs whenever "name" changes and updates greeting text.
  useEffect(() => {
    if (!name.trim()) {
      setGreeting("Type a name to see useEffect update this text.");
      return;
    }

    setGreeting(`Hello, ${name.trim()}! useEffect detected your input change.`);
  }, [name]);

  // This function uses useRef to focus the input when user clicks the button.
  function handleFocusNoteInput() {
    if (!noteInputRef.current) {
      return;
    }

    noteInputRef.current.focus();
    noteInputRef.current.select();
  }

  // This function updates context value shared by all nested consumers.
  function handleToggleMode() {
    setMode((current) => (current === "Light" ? "Dark" : "Light"));
  }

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
              <strong>How it works:</strong> useState creates a value and a setter function. When you
              call the setter, React re-renders the component with the new value.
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
              <strong>How it works:</strong> useEffect runs after render. It is used for side effects
              like syncing data, timers, API calls, or reacting to state changes.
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

      <article className="hook-card">
        <button
          type="button"
          className="hook-title-button"
          onClick={() => setShowUseRefExample((current) => !current)}
        >
          useRef Hook
        </button>

        {showUseRefExample && (
          <div className="hook-content">
            <p className="hook-note">
              <strong>How it works:</strong> useRef stores a value in <code>.current</code>. Updating
              this value does not re-render the component. It is commonly used to access DOM elements.
            </p>

            <label className="form-label" htmlFor="note-input">
              Quick Note
            </label>
            <input
              id="note-input"
              ref={noteInputRef}
              type="text"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              onFocus={() => setIsNoteFocused(true)}
              onBlur={() => setIsNoteFocused(false)}
              placeholder="Write a note here"
            />

            <div className="hook-actions">
              <button type="button" className="primary-button" onClick={handleFocusNoteInput}>
                Focus Input
              </button>
            </div>

            <p className="hook-note">
              Current value: <strong>{note || "(empty)"}</strong>
            </p>
            <p className="hook-note">
              Focus status: <strong>{isNoteFocused ? "Input is focused" : "Input is not focused"}</strong>
            </p>
          </div>
        )}
      </article>

      <article className="hook-card">
        <button
          type="button"
          className="hook-title-button"
          onClick={() => setShowUseContextExample((current) => !current)}
        >
          useContext Hook
        </button>

        {showUseContextExample && (
          <div className="hook-content">
            <p className="hook-note">
              <strong>How it works:</strong> useContext reads a shared value from the nearest
              Context Provider. This helps when many nested components need the same data.
            </p>

            <DemoThemeContext.Provider value={{ mode, toggleMode: handleToggleMode }}>
              <p className="hook-result">
                Provider value in parent component: <strong>{mode} Mode</strong>
              </p>

              <div className="hook-actions">
                <button type="button" className="primary-button" onClick={handleToggleMode}>
                  Toggle Theme Mode
                </button>
              </div>

              <ThemePreviewCard />
            </DemoThemeContext.Provider>
          </div>
        )}
      </article>
    </section>
  );
}

export default TestingPage;
