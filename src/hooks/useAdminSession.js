// src/hooks/useAdminSession.js

import { useCallback, useEffect, useState } from "react";
import { api, getToken, setToken } from "../lib/api.js";

export default function useAdminSession() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(getToken()));
  const [error, setError] = useState("");

  // Restore the login after a page refresh.
  useEffect(() => {
    if (!getToken()) return;

    let active = true;

    api("/api/auth/me", { auth: true })
      .then((data) => active && setUser(data.user))
      .catch((err) => {
        if (!active) return;
        setUser(null);
        if (err.status !== 401) setError(err.message);
      })
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (email, password) => {
    const data = await api("/api/auth/login", {
      method: "POST",
      body: { email, password },
    });

    setToken(data.token);
    setError("");
    setUser(data.user);
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
  }, []);

  return { user, loading, error, login, logout };
}
