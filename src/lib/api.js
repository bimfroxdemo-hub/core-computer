// src/lib/api.js — tiny fetch wrapper for the Express/MySQL backend.

// Dev: Vite proxies /api and /uploads to the server (see vite.config.js).
// Production: set VITE_API_URL=https://api.corecomputercctv.in
export const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

const TOKEN_KEY = "cc_admin_token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (t) =>
  t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY);

export async function api(path, { method = "GET", body, auth = false } = {}) {
  const headers = {};
  const isForm = body instanceof FormData;

  if (body && !isForm) headers["Content-Type"] = "application/json";
  if (auth && getToken()) headers.Authorization = `Bearer ${getToken()}`;

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
    });
  } catch {
    throw new Error("Could not reach the server. Is the backend running?");
  }

  const data = await res.json().catch(() => null);

  if (res.ok && data === null) {
    throw new Error(
      "The server did not return valid data. The backend API may not be connected (check VITE_API_URL)."
    );
  }

  if (!res.ok) {
    if (res.status === 401 && auth) setToken(null);
    const err = new Error(data?.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }

  return data;
}
