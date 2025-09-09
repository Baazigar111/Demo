// CommentForm.js
import React, { useState } from "react";
import axios from "axios";

function CommentForm({ task, fetchComments }) {
  const [text, setText] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!task || !text.trim()) return;

    await axios.post(`http://127.0.0.1:5000/api/tasks/${task.id}/comments`, {
      text,
    });

    setText(""); // clear input
    fetchComments(); // reload comments
  };

  return (
    <form onSubmit={handleSubmit} className="comment-form">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a comment..."
      />
      <button type="submit">➕ Add Comment</button>
    </form>
  );
}

export default CommentForm;
