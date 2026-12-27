import { useState, useEffect, useRef, useCallback } from "react";
import "./App.css";

const API_URL = "https://dummyjson.com/users";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [totalUsers, setTotalUsers] = useState(0);

  const controllerRef = useRef(null);

  // Pagination calculations
  const skip = (currentPage - 1) * itemsPerPage;
  const totalPages = Math.ceil(totalUsers / itemsPerPage);

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  const startItem = users.length === 0 ? 0 : skip + 1;
  const endItem = users.length === 0 ? 0 : skip + users.length;

  // Fetch paginated users
  const fetchUsers = useCallback(async () => {
    controllerRef.current?.abort();

    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${API_URL}?limit=${itemsPerPage}&skip=${skip}`,
        {
          signal: controller.signal,
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();

      if (!controller.signal.aborted) {
        setUsers(data.users);
        setTotalUsers(data.total);
      }
    } catch (err) {
      if (!controller.signal.aborted && err.name !== "AbortError") {
        setError(err.message);
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, [itemsPerPage, skip]);

  useEffect(() => {
    fetchUsers();

    return () => {
      controllerRef.current?.abort();
    };
  }, [fetchUsers]);

  // Pagination handlers
  const handlePrevious = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const handleNext = () => {
    if (totalPages === 0) return;

    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  };

  const handlePageSizeChange = (e) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  return (
    <div className="container">
      <div className="header">
        <h3>User List</h3>

        <button onClick={fetchUsers} disabled={loading}>
          Refresh
        </button>
      </div>

      <label>
        Users per page:

        <select
          value={itemsPerPage}
          onChange={handlePageSizeChange}
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
        </select>
      </label>

      {loading ? (
        <p>Loading users...</p>
      ) : error ? (
        <div>
          <p className="error">{error}</p>
          <button onClick={fetchUsers}>Retry</button>
        </div>
      ) : users.length === 0 ? (
        <p>No users found</p>
      ) : (
        <div className="user-list">
          {users.map((user) => {
            return (
              <div key={user.id} className="user-item">
                <h4>
                  {user.firstName} {user.lastName}
                </h4>

                <p>Email: {user.email}</p>
                <p>Phone: {user.phone}</p>
                <p>Company: {user.company.name}</p>
              </div>
            );
          })}

          <p>
            Showing {startItem}–{endItem} of {totalUsers} users
          </p>
        </div>
      )}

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