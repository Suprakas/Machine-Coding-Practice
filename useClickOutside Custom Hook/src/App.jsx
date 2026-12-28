import { useState, useRef, useCallback } from "react";
import useClickOutside from "./hooks/useClickOutside";
import "./App.css";

const frameworks = [
  "React",
  "Angular",
  "Vue",
  "Next.js",
  "Svelte",
];

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("");

  const dropdownRef = useRef(null);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  useClickOutside(dropdownRef, handleClose, isOpen);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  const handleSelect = (framework) => {
    setSelected(framework);
    setIsOpen(false);
  };

  return (
    <div className="container">
      <h3>Framework Dropdown</h3>

      <div className="dropdown" ref={dropdownRef}>
        <button
          type="button"
          className="dropdown-toggle"
          onClick={handleToggle}
        >
          {selected || "Select a framework"}
          <span>{isOpen ? "▲" : "▼"}</span>
        </button>

        {isOpen && (
          <div className="dropdown-menu">
            {frameworks.map((framework) => (
              <button
                type="button"
                key={framework}
                className="option"
                onClick={() => handleSelect(framework)}
              >
                {framework}
              </button>
            ))}
          </div>
        )}
      </div>

      <p>Selected framework: {selected || "None"}</p>
    </div>
  );
}

export default App;