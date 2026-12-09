import { useMemo, useSyncExternalStore } from "react";
import jwtDecode from "jwt-decode";

const listeners = new Set();
const notify = () => listeners.forEach((listener) => listener());

export const getToken = () => localStorage.getItem("token");

export const setToken = (token) => {
  localStorage.setItem("token", token);
  notify();
};

export const clearToken = () => {
  localStorage.removeItem("token");
  notify();
};

// Returns the user info stored in the token, or null if the token is invalid
const decodeUser = (token) => {
  try {
    const { username, userId } = jwtDecode(token);
    return { username, userId };
  } catch {
    return null;
  }
};
const subscribe = (callback) => {
  listeners.add(callback);
  // "storage" fires when another browser tab logs in or out
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
};

export const useAuth = () => {
  const token = useSyncExternalStore(subscribe, getToken);
  // useMemo: only decode again when the token itself changes
  const user = useMemo(() => (token ? decodeUser(token) : null), [token]);
  return { token, isLoggedIn: Boolean(token), user };
};
