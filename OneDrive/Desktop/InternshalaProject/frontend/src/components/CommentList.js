// src/components/CommentList.js
import React, { useEffect, useState } from "react";
import { fetchComments, addComment, deleteComment } from "../api";

function CommentList({ task }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  const loadComments = async () => {
    if (!task) return;
    const data = await fetchComments(task.id);
    setComments(data);
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!text) return;
    await addComment(task.id, text);
    setText("");
    loadComments();
  };

  const handleDelete = async (id) => {
    await deleteComment(id);
    loadComments();
  };

  useEffect(() => {
    loadComments();
  }, [task]);

  if (!task) return <p>Select a task to view comments</p>;

  return (
    <div className="comment-list">
      <h4>Comments for {task.title}</h4>
      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Add a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ padding: "5px", marginRight: "5px" }}
        />
        <button type="submit" style={{ padding: "5px 10px", cursor: "pointer" }}>
          Add
        </button>
      </form>

      {comments.map((c) => (
        <div
          key={c.id}
          className="comment-item"
          style={{ borderBottom: "1px solid #ddd", padding: "5px", cursor: "pointer" }}
        >
          {c.text}
          <button
            style={{ float: "right", cursor: "pointer" }}
            onClick={() => handleDelete(c.id)}
          >
            ❌
          </button>
        </div>
      ))}
    </div>
  );
}

export default CommentList;
