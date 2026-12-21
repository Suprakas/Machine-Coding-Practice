import { useState } from "react";
import "./App.css";

const employees = [
  { id: 1, name: "Rahul Sharma" },
  { id: 2, name: "Priya Singh" },
  { id: 3, name: "Amit Kumar" },
  { id: 4, name: "Sneha Das" },
  { id: 5, name: "Rohit Verma" },
  { id: 6, name: "Anjali Roy" },
  { id: 7, name: "Vikram Patel" },
  { id: 8, name: "Neha Gupta" },
  { id: 9, name: "Arjun Mehta" },
  { id: 10, name: "Pooja Sen" },
  { id: 11, name: "Suman Ghosh" },
  { id: 12, name: "Karan Shah" },
  { id: 13, name: "Riya Bose" },
  { id: 14, name: "Aditya Das" },
  { id: 15, name: "Simran Kaur" },
  { id: 16, name: "Akash Roy" },
  { id: 17, name: "Nisha Jain" },
  { id: 18, name: "Varun Singh" },
  { id: 19, name: "Meera Patel" },
  { id: 20, name: "Sourav Dutta" },
];

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Pagination calculations
  const totalPages = Math.ceil(employees.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const paginatedEmployees = employees.slice(startIndex, endIndex);

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  const startItem = startIndex + 1;
  const endItem = Math.min(endIndex, employees.length);

  const handlePrevious = () => {
    setCurrentPage(prev => Math.max(1, prev - 1));
  };

  const handleNext = () => {
    setCurrentPage(prev => Math.min(totalPages, prev + 1));
  };

  const handlePageSizeChange = (e) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  return (
    <div className="container">
      <h3>Employee Pagination</h3>

      <label>
        Employees per page:
        <select
          value={itemsPerPage}
          onChange={handlePageSizeChange}
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={15}>15</option>
        </select>
      </label>

      <div className="employee-list">
        {paginatedEmployees.map((employee) => {
          return (
            <div key={employee.id} className="employee-item">
              <p>{employee.name}</p>
            </div>
          );
        })}
      </div>

      <p>
        Showing {startItem}–{endItem} of {employees.length} employees
      </p>

      <div className="pagination">
        <button
          onClick={handlePrevious}
          disabled={currentPage === 1}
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
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>

      <p>Page {currentPage} of {totalPages}</p>
    </div>
  );
}

export default App;