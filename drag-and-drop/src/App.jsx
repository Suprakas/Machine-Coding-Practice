import { useState } from "react";
import "./App.css";

const initialTasks = [
  { id: 1, title: "Learn React" },
  { id: 2, title: "Practice JavaScript" },
  { id: 3, title: "Build a project" },
  { id: 4, title: "Prepare for interviews" },
  { id: 5, title: "Apply for jobs" },
];

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [draggedId, setDraggedId] = useState(null);
  const [dragOverId, setDragOverId] = useState(null);

  const isOriginalOrder = tasks.every(
    (task, index) => task.id === initialTasks[index].id
  );

  const handleDragStart = (e, id) => {
    setDraggedId(id);

    e.dataTransfer.setData("text/plain", String(id));
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e, id) => {
    if (draggedId === null) return;

    e.preventDefault();
    e.dataTransfer.dropEffect = "move";

    setDragOverId(id);
  };

  const handleDragLeave = (id) => {
    setDragOverId((prev) => (prev === id ? null : prev));
  };

  const handleDragEnd = () => {
    setDraggedId(null);
    setDragOverId(null);
  };

  const handleDrop = (e, targetId) => {
    e.preventDefault();

    if (draggedId === null) return;

    const sourceId = Number(
      e.dataTransfer.getData("text/plain")
    );

    handleDragEnd();

    if (sourceId === targetId) return;

    setTasks((prev) => {
      const sourceIndex = prev.findIndex(
        (task) => task.id === sourceId
      );

      const targetIndex = prev.findIndex(
        (task) => task.id === targetId
      );

      if (sourceIndex === -1 || targetIndex === -1) {
        return prev;
      }

      // Remove and insert without mutating state
      const updatedTasks = [...prev];

      const [movedTask] = updatedTasks.splice(sourceIndex, 1);

      updatedTasks.splice(targetIndex, 0, movedTask);

      return updatedTasks;
    });
  };

  const handleReset = () => {
    setTasks([...initialTasks]);
    handleDragEnd();
  };

  return (
    <div className="container">
      <h3>Reorder Tasks</h3>

      <div className="task-list">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`task-item
              ${draggedId === task.id ? "dragging" : ""}
              ${
                dragOverId === task.id && draggedId !== task.id
                  ? "drag-over"
                  : ""
              }
            `}
            draggable
            onDragStart={(e) => handleDragStart(e, task.id)}
            onDragOver={(e) => handleDragOver(e, task.id)}
            onDragLeave={() => handleDragLeave(task.id)}
            onDrop={(e) => handleDrop(e, task.id)}
            onDragEnd={handleDragEnd}
          >
            {task.title}
          </div>
        ))}
      </div>

      <button
        onClick={handleReset}
        disabled={isOriginalOrder}
      >
        Reset Order
      </button>
    </div>
  );
}

export default App;