import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
  withCredentials: true,
});

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const authApi = {
  register: (payload) => api.post("/auth/register", payload),
  login: (payload) => api.post("/auth/login", payload),
  logout: () => api.post("/auth/logout"),
  me: () => api.get("/auth/me"),
};

export const lotteryApi = {
  overview: () => api.get("/lottery/overview"),
  generate: () => api.post("/lottery/generate"),
  verify: (payload) => api.post("/lottery/verify", payload),
  issueUserNumber: () => api.post("/lottery/issue-user-number"),
  getUserNumber: () => api.get("/lottery/my-number"),
  getUserProfile: () => api.get("/lottery/me"),
  verifyUserToken: () => api.post("/lottery/verify-user-token"),
};
