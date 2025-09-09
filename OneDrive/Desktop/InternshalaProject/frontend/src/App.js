// src/App.js
import React, { useState } from "react";
import TaskList from "./components/TaskList";
import CommentList from "./components/CommentList";

function App() {
  const [selectedTask, setSelectedTask] = useState(null);

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ textAlign: "center", color: "#4CAF50" }}>Task Manager ✅</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        <TaskList setSelectedTask={setSelectedTask} />
        <CommentList task={selectedTask} />
      </div>
    </div>
  );
}

export default App;
