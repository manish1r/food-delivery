// const API_BASE = 'http://localhost:4000/api';

// export async function api(path, { method = 'GET', body, token } = {}) {
//   const headers = { 'Content-Type': 'application/json' };
//   if (token) headers.Authorization = `Bearer ${token}`;
//   const res = await fetch(`${API_BASE}${path}`, {
//     method,
//     headers,
//     body: body ? JSON.stringify(body) : undefined,
//   });
//   return res.json();
// }
// export default api;
// src/api/apiClient.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000/api", // ✅ backend base URL
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Automatically attach JWT token if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
