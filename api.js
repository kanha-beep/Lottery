import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
  withCredentials: true,
});

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const authApi = {
  register: (payload) => api.post("/api/auth/register", payload),
  login: (payload) => api.post("/api/auth/login", payload),
  logout: () => api.post("/api/auth/logout"),
  me: () => api.get("/api/auth/me"),
};

export const lotteryApi = {
  overview: () => api.get("/api/lottery/overview"),
  generate: () => api.post("/api/lottery/generate"),
  verify: (payload) => api.post("/api/lottery/verify", payload),
  issueUserNumber: () => api.post("/api/lottery/issue-user-number"),
  getUserNumber: () => api.get("/api/lottery/my-number"),
  getUserProfile: () => api.get("/api/lottery/me"),
  verifyUserToken: () => api.post("/api/lottery/verify-user-token"),
};
