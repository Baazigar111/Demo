// src/api.js
import axios from "axios";

// Base URL for backend (update if backend URL changes)
export const API_BASE_URL = "https://internshala-backend-c374.onrender.com/api";

// Tasks
export const fetchTasks = async () => {
  try {
    const res = await axios.get(`${API_BASE_URL}/tasks`);
    return res.data;
  } catch (err) {
    console.error("Error fetching tasks:", err);
    throw err;
  }
};

export const addTask = async (title, description) => {
  try {
    const res = await axios.post(`${API_BASE_URL}/tasks`, { title, description });
    return res.data;
  } catch (err) {
    console.error("Error adding task:", err);
    throw err;
  }
};

export const deleteTask = async (id) => {
  try {
    await axios.delete(`${API_BASE_URL}/tasks/${id}`);
  } catch (err) {
    console.error("Error deleting task:", err);
    throw err;
  }
};

// Comments
export const fetchComments = async (taskId) => {
  try {
    const res = await axios.get(`${API_BASE_URL}/tasks/${taskId}/comments`);
    return res.data;
  } catch (err) {
    console.error("Error fetching comments:", err);
    throw err;
  }
};

export const addComment = async (taskId, text) => {
  try {
    const res = await axios.post(`${API_BASE_URL}/tasks/${taskId}/comments`, { text });
    return res.data;
  } catch (err) {
    console.error("Error adding comment:", err);
    throw err;
  }
};

export const deleteComment = async (commentId) => {
  try {
    await axios.delete(`${API_BASE_URL}/comments/${commentId}`);
  } catch (err) {
    console.error("Error deleting comment:", err);
    throw err;
  }
};
