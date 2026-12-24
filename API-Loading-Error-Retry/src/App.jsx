import { useState, useEffect, useRef, useCallback } from "react";
import "./App.css";

const API_URL = "https://jsonplaceholder.typicode.com/users";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const controllerRef = useRef(null);

  const fetchUsers = useCallback(async () => {
    // Cancel previous request
    controllerRef.current?.abort();

    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL, {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();

      if (!controller.signal.aborted) {
        setUsers(data);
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
  }, []);

  useEffect(() => {
    fetchUsers();

    // Cancel pending request on unmount
    return () => {
      controllerRef.current?.abort();
    };
  }, [fetchUsers]);

  return (
    <div className="container">
      <div className="header">
        <h3>User List</h3>

        <button onClick={fetchUsers} disabled={loading}>
          Refresh
        </button>
      </div>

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
                <h4>{user.name}</h4>
                <p>Email: {user.email}</p>
                <p>Phone: {user.phone}</p>
                <p>Company: {user.company.name}</p>
              </div>
            );
          })}
          <p>Total users: {users.length}</p>
        </div>
      )}
    </div>
  );
}

export default App;