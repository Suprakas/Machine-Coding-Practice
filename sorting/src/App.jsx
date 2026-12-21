import { useState } from "react";
import "./App.css";

const employees = [
  {
    id: 1,
    name: "Rahul Sharma",
    salary: 45000,
  },
  {
    id: 2,
    name: "Priya Singh",
    salary: 65000,
  },
  {
    id: 3,
    name: "Amit Kumar",
    salary: 35000,
  },
  {
    id: 4,
    name: "Sneha Das",
    salary: 55000,
  },
  {
    id: 5,
    name: "Rohit Verma",
    salary: 40000,
  },
  {
    id: 6,
    name: "Anjali Roy",
    salary: 60000,
  },
];

function App() {
  const [sortBy, setSortBy] = useState("default");

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  const sortedEmployees = [...employees];

  if (sortBy === "nameAsc") {
    sortedEmployees.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === "nameDesc") {
    sortedEmployees.sort((a, b) => b.name.localeCompare(a.name));
  } else if (sortBy === "salaryAsc") {
    sortedEmployees.sort((a, b) => a.salary - b.salary);
  } else if (sortBy === "salaryDesc") {
    sortedEmployees.sort((a, b) => b.salary - a.salary);
  }

  const handleReset = () => {
    setSortBy("default");
  };

  return (
    <div className="container">
      <h3>Employee sorting</h3>

      <div className="employee-list">
        {sortedEmployees.map((employee) => {
          return (
            <div key={employee.id} className="employee-item">
              <p>
                {employee.name} - {employee.salary}
              </p>
            </div>
          );
        })}
      </div>

      <div className="input-group">
        <label>
          Sort Employees by
          <select value={sortBy} onChange={handleSortChange}>
            <option value="default">Default Order</option>
            <option value="nameAsc">Name (A-Z)</option>
            <option value="nameDesc">Name (Z-A)</option>
            <option value="salaryAsc">Salary (Low to High)</option>
            <option value="salaryDesc">Salary (High to Low)</option>
          </select>
        </label>

        <button
          type="button"
          onClick={handleReset}
          disabled={sortBy === "default"}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;
