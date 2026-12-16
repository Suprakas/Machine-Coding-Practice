import { useState } from "react";
import "./App.css";

const employees = [
  { id: 1, name: "Rahul Sharma", role: "Frontend Developer" },
  { id: 2, name: "Priya Singh", role: "Backend Developer" },
  { id: 3, name: "Amit Kumar", role: "Full Stack Developer" },
  { id: 4, name: "Sneha Das", role: "UI Designer" },
  { id: 5, name: "Rohit Verma", role: "Frontend Developer" },
  { id: 6, name: "Anjali Roy", role: "QA Engineer" },
];

function App() {
  const [search, setSearch] = useState("");

  const handleChange = (e) => {
    setSearch(e.target.value);
  };

  const handleClear = () => {
    setSearch("");
  };

  const searchTerm = search.trim().toLowerCase();

  const filteredEmployees = employees.filter((employee) => {
    const employeeName = employee.name.toLowerCase();
    const employeeRole = employee.role.toLowerCase();

    return (
      employeeName.includes(searchTerm) || employeeRole.includes(searchTerm)
    );
  });

  return (
    <div className="container">
      <h2>Employee Search</h2>

      <div className="input-group">
        <input
          type="text"
          placeholder="Search employees..."
          value={search}
          onChange={handleChange}
        />
        <button
          type="button"
          onClick={handleClear}
          disabled={search === ""}
        >
          Clear
        </button>
      </div>

      <p>Showing {filteredEmployees.length} of {employees.length} employees</p>

      <div className="employee-list">
        {filteredEmployees.length === 0 ? (
          <p>No employees found</p>
        ) : (
          filteredEmployees.map((employee) => {
            return (
              <div key={employee.id} className="employee-item">
                <strong>{employee.name}</strong>
                <p>{employee.role}</p>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default App;
