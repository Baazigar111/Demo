// src/components/TaskForm.js
import React, { useState } from "react";
import { addTask } from "../api";

function TaskForm({ reloadTasks }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title) return;
    await addTask(title, description);
    setTitle("");
    setDescription("");
    reloadTasks();
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        style={{ padding: "5px", marginRight: "5px" }}
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{ padding: "5px", marginRight: "5px" }}
      />
      <button type="submit" style={{ padding: "5px 10px", cursor: "pointer" }}>
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;
