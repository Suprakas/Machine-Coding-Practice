import { useState } from "react";
import "./App.css";

const filters = ["all", "active", "completed"];

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const [filter, setFilter] = useState("all");

  const handleChange = (e) => {
    setTask(e.target.value);
  };

  // Add task
  const handleAddTodo = () => {
    if (!task.trim()) return;

    const newTodo = {
      id: crypto.randomUUID(),
      text: task.trim(),
      completed: false,
    };

    setTodos((prev) => [...prev, newTodo]);
    setTask("");
  };

  // Toggle completion
  const handleToggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Delete task
  const handleDeleteTodo = (id) => {
    setTodos((prev) =>
      prev.filter((todo) => todo.id !== id)
    );

    if (editId === id) {
      handleCancelEdit();
    }
  };

  // Start editing
  const handleEditTodo = (todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  // Save edited task
  const handleSaveTodo = () => {
    if (!editText.trim()) return;

    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === editId
          ? { ...todo, text: editText.trim() }
          : todo
      )
    );

    handleCancelEdit();
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditId(null);
    setEditText("");
  };

  // Clear completed tasks
  const handleClearCompleted = () => {
    setTodos((prev) =>
      prev.filter((todo) => !todo.completed)
    );

    if (
      todos.some(
        (todo) => todo.id === editId && todo.completed
      )
    ) {
      handleCancelEdit();
    }
  };

  // Filter tasks
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") {
      return !todo.completed;
    }

    if (filter === "completed") {
      return todo.completed;
    }

    return true;
  });

  // Derived values
  const totalCount = todos.length;

  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length;

  const remainingCount = totalCount - completedCount;

  return (
    <div className="container">
      <h2>Todo List</h2>

      <div className="input-group">
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={handleChange}
        />

        <button
          type="button"
          onClick={handleAddTodo}
          disabled={!task.trim()}
        >
          Add
        </button>
      </div>

      <div className="filter-group">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setFilter(item);
              handleCancelEdit();
            }}
            disabled={filter === item}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="todo-list">
        {filteredTodos.length === 0 && (
          <p>No tasks found</p>
        )}

        {filteredTodos.map((todo) => (
          <div className="todo-item" key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggleTodo(todo.id)}
              disabled={editId === todo.id}
            />

            {editId === todo.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) =>
                    setEditText(e.target.value)
                  }
                />

                <button
                  type="button"
                  onClick={handleSaveTodo}
                  disabled={!editText.trim()}
                >
                  Save
                </button>

                <button
                  type="button"
                  onClick={handleCancelEdit}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span
                  style={{
                    textDecoration: todo.completed
                      ? "line-through"
                      : "none",
                  }}
                >
                  {todo.text}
                </span>

                <button
                  type="button"
                  onClick={() => handleEditTodo(todo)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDeleteTodo(todo.id)}
                >
                  Delete
                </button>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="todo-summary">
        <p>Total: {totalCount}</p>
        <p>Completed: {completedCount}</p>
        <p>Remaining: {remainingCount}</p>

        <button
          type="button"
          onClick={handleClearCompleted}
          disabled={completedCount === 0}
        >
          Clear Completed
        </button>
      </div>
    </div>
  );
}

export default App;