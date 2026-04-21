import axios from "axios";

const BASE_URL = "http://localhost:8000/api/";

const API = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: Add interceptors here if needed for auth tokens or error handling
// API.interceptors.request.use(...)

export default API;
