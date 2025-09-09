// src/components/TaskList.js
import React, { useEffect, useState } from "react";
import { fetchTasks, deleteTask } from "../api";
import TaskForm from "./TaskForm";

function TaskList({ setSelectedTask }) {
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    const data = await fetchTasks();
    setTasks(data);
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    loadTasks();
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div className="task-list">
      <h3>Tasks</h3>
      <TaskForm reloadTasks={loadTasks} />

      {tasks.length === 0 ? (
        <p>No tasks yet. Add one above 👆</p>
      ) : (
        tasks.map((task) => (
          <div
            key={task.id}
            className="task-item"
            onClick={() => setSelectedTask(task)}
            style={{ cursor: "pointer", padding: "10px", border: "1px solid #ccc", marginBottom: "5px", borderRadius: "5px" }}
          >
            <span>{task.title}</span>
            <button
              style={{ float: "right", cursor: "pointer" }}
              onClick={(e) => { e.stopPropagation(); handleDelete(task.id); }}
            >
              ❌
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default TaskList;
