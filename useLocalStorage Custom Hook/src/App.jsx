import useLocalStorage from "./hooks/useLocalStorage";
import "./App.css";

function App() {
  const [theme, setTheme] = useLocalStorage("theme", "light");
  const [count, setCount] = useLocalStorage("count", 0);
  const [name, setName] = useLocalStorage("name", "");

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const handleReset = () => {
    setTheme("light");
    setCount(0);
    setName("");
  };

  return (
    <div className={`container ${theme}`}>
      <h3>LocalStorage Demo</h3>

      <section>
        <h4>Theme Toggle</h4>

        <p>Current theme: {theme}</p>

        <button onClick={handleToggleTheme}>
          Toggle Theme
        </button>
      </section>

      <section>
        <h4>Counter</h4>

        <p>Count: {count}</p>

        <button onClick={() => setCount((prev) => prev - 1)}>
          Decrement
        </button>

        <button onClick={() => setCount((prev) => prev + 1)}>
          Increment
        </button>
      </section>

      <section>
        <h4>User Name</h4>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <p>Hello, {name || "Guest"}!</p>
      </section>

      <button onClick={handleReset}>Reset All</button>
    </div>
  );
}

export default App;