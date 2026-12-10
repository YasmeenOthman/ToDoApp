import axios from "axios";
import { clearToken } from "./auth";

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const api = axios.create({ baseURL: API_URL });

// If the session is dead, log out everywhere. AuthWrapper then redirects to /login.
const SESSION_ERRORS = ["NO_TOKEN", "TOKEN_EXPIRED", "INVALID_TOKEN"];

// What is an Axios interceptor?
// An interceptor is a function that Axios executes automatically whenever an API response comes back.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (SESSION_ERRORS.includes(error.response?.data?.code)) {
      clearToken();
    }
    return Promise.reject(error);
  },
);

// One place that turns any axios error into a message a person can use
export const getErrorMessage = (
  error,
  fallback = "Something went wrong. Please try again.",
) => {
  if (error.response?.data?.msg) return error.response.data.msg;
  if (error.code === "ECONNABORTED") {
    return "The server took too long to respond. It may be waking up, so please try again.";
  }
  if (!error.response) {
    return "Can’t reach the server. Check your connection and try again.";
  }
  return fallback;
};

export default api;
