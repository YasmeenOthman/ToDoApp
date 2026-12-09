import { useSyncExternalStore } from "react";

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
  return { token, isLoggedIn: Boolean(token) };
};
