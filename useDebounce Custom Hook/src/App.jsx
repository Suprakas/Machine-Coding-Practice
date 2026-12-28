import { useState } from "react";
import useDebounce from "./hooks/useDebounce";
import "./App.css";

const employees = [
  { id: 1, name: "Rahul Sharma", role: "Frontend Developer" },
  { id: 2, name: "Priya Singh", role: "Backend Developer" },
  { id: 3, name: "Amit Kumar", role: "Full Stack Developer" },
  { id: 4, name: "Sneha Das", role: "UI/UX Designer" },
  { id: 5, name: "Rohit Verma", role: "DevOps Engineer" },
  { id: 6, name: "Anjali Roy", role: "QA Engineer" },
  { id: 7, name: "Vikram Sen", role: "Frontend Developer" },
  { id: 8, name: "Neha Gupta", role: "Product Manager" },
];

function App() {
  const [search, setSearch] = useState("");
  const [delay, setDelay] = useState(500);

  const debouncedSearch = useDebounce(search, delay);
  const isDebouncing = search !== debouncedSearch;
  const query = debouncedSearch.trim().toLowerCase();

  const filteredEmployees = employees.filter((employee) => {
    return (
      employee.name.toLowerCase().includes(query) ||
      employee.role.toLowerCase().includes(query)
    );
  });

  const handleClear = () => {
    setSearch("");
  };

  return (
    <div className="container">
      <h3>Employee Search</h3>

      <div className="input-group">
        <input
          type="text"
          placeholder="Search employees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          type="button"
          onClick={handleClear}
          disabled={search === ""}
        >
          Clear
        </button>

        <select
          value={delay}
          onChange={(e) => setDelay(Number(e.target.value))}
        >
          <option value={300}>300 ms</option>
          <option value={500}>500 ms</option>
          <option value={1000}>1000 ms</option>
        </select>
      </div>

      <p>Search Value: {search}</p>
      <p>Debounced Value: {debouncedSearch}</p>

      {isDebouncing && (
        <p className="status">Waiting for typing to stop...</p>
      )}

      <p>{filteredEmployees.length} employees found</p>

      <div className="employee-list">
        {filteredEmployees.length > 0 ? (
          filteredEmployees.map((employee) => (
            <div key={employee.id} className="employee">
              <strong>{employee.name}</strong>
              <p>{employee.role}</p>
            </div>
          ))
        ) : (
          <p>No employees found.</p>
        )}
      </div>
    </div>
  );
}

export default App;