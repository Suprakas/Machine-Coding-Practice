import { useState } from "react";
import "./App.css";

const employees = [
  { id: 1, name: "Rahul Sharma", role: "Frontend Developer", salary: 45000 },
  { id: 2, name: "Priya Singh", role: "Backend Developer", salary: 65000 },
  { id: 3, name: "Amit Kumar", role: "Full Stack Developer", salary: 35000 },
  { id: 4, name: "Sneha Das", role: "UI Designer", salary: 55000 },
  { id: 5, name: "Rohit Verma", role: "Frontend Developer", salary: 40000 },
  { id: 6, name: "Anjali Roy", role: "QA Engineer", salary: 60000 },
  { id: 7, name: "Vikram Patel", role: "Backend Developer", salary: 70000 },
  { id: 8, name: "Neha Gupta", role: "Frontend Developer", salary: 50000 },
  { id: 9, name: "Arjun Mehta", role: "Full Stack Developer", salary: 75000 },
  { id: 10, name: "Pooja Sen", role: "UI Designer", salary: 48000 },
  { id: 11, name: "Suman Ghosh", role: "QA Engineer", salary: 42000 },
  { id: 12, name: "Karan Shah", role: "Backend Developer", salary: 58000 },
  { id: 13, name: "Riya Bose", role: "Frontend Developer", salary: 52000 },
  { id: 14, name: "Aditya Das", role: "Full Stack Developer", salary: 68000 },
  { id: 15, name: "Simran Kaur", role: "QA Engineer", salary: 46000 },
];

function App() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Searching
  const searchTerm = search.trim().toLowerCase();

  const filteredEmployees = employees.filter((employee) => {
    const employeeName = employee.name.toLowerCase();
    const employeeRole = employee.role.toLowerCase();

    return (
      employeeName.includes(searchTerm) ||
      employeeRole.includes(searchTerm)
    );
  });

  // Sorting
  const sortedEmployees = [...filteredEmployees];

  if (sortBy === "nameAsc") {
    sortedEmployees.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === "nameDesc") {
    sortedEmployees.sort((a, b) => b.name.localeCompare(a.name));
  } else if (sortBy === "salaryAsc") {
    sortedEmployees.sort((a, b) => a.salary - b.salary);
  } else if (sortBy === "salaryDesc") {
    sortedEmployees.sort((a, b) => b.salary - a.salary);
  }

  // Pagination
  const totalPages = Math.ceil(
    sortedEmployees.length / itemsPerPage
  );

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const paginatedEmployees = sortedEmployees.slice(
    startIndex,
    endIndex
  );

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  // Result count
  const startItem =
    sortedEmployees.length === 0 ? 0 : startIndex + 1;

  const endItem = Math.min(endIndex, sortedEmployees.length);

  const isDefault =
    search === "" &&
    sortBy === "default" &&
    currentPage === 1 &&
    itemsPerPage === 5;

  // Event handlers
  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    setCurrentPage(1);
  };

  const handlePageSizeChange = (e) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  const handlePrevious = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const handleNext = () => {
    if (totalPages === 0) return;

    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  };

  const handleReset = () => {
    setSearch("");
    setSortBy("default");
    setCurrentPage(1);
    setItemsPerPage(5);
  };

  return (
    <div className="container">
      <h3>Employee Management</h3>

      <div className="input-group">
      <label>Search Employees</label>
        <input
          type="text"
          placeholder="Search by name or role"
          value={search}
          onChange={handleSearchChange}
        />

        <select value={sortBy} onChange={handleSortChange}>
          <option value="default">Default Order</option>
          <option value="nameAsc">Name (A-Z)</option>
          <option value="nameDesc">Name (Z-A)</option>
          <option value="salaryAsc">Salary (Low to High)</option>
          <option value="salaryDesc">Salary (High to Low)</option>
        </select>

        <label>
          Rows per page:
          <select
            value={itemsPerPage}
            onChange={handlePageSizeChange}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={15}>15</option>
          </select>
        </label>

        <button onClick={handleReset} disabled={isDefault}>
          Reset
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Role</th>
            <th>Salary</th>
          </tr>
        </thead>

        <tbody>
          {paginatedEmployees.length === 0 ? (
            <tr>
              <td colSpan={4}>No employees found</td>
            </tr>
          ) : (
            paginatedEmployees.map((employee) => {
              return (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{employee.name}</td>
                  <td>{employee.role}</td>
                  <td>{employee.salary}</td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>

      <p>
        Showing {startItem}–{endItem} of{" "}
        {sortedEmployees.length} employees
      </p>

      <div className="pagination">
        <button
          onClick={handlePrevious}
          disabled={currentPage <= 1}
        >
          Previous
        </button>

        {pageNumbers.map((page) => {
          return (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={currentPage === page ? "active" : ""}
            >
              {page}
            </button>
          );
        })}

        <button
          onClick={handleNext}
          disabled={currentPage >= totalPages}
        >
          Next
        </button>
      </div>

      <p>
        Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
      </p>
    </div>
  );
}

export default App;