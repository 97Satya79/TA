import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { fetchCurrentUser, loginUser, registerUser, setAuthToken } from "../services/api";

const AuthContext = createContext(null);
const STORAGE_KEY = "moviescope_auth_token";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem(STORAGE_KEY) || "");
  const [authLoading, setAuthLoading] = useState(Boolean(token));
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    if (!token) {
      setAuthToken("");
      setAuthLoading(false);
      return;
    }

    setAuthToken(token);
    restoreSession();
  }, [token]);

  const restoreSession = async () => {
    try {
      setAuthLoading(true);
      const currentUser = await fetchCurrentUser();
      setUser(currentUser);
      setAuthError("");
    } catch (error) {
      logout();
      setAuthError("Your session expired. Please log in again.");
    } finally {
      setAuthLoading(false);
    }
  };

  const persistAuth = (payload) => {
    localStorage.setItem(STORAGE_KEY, payload.token);
    setAuthToken(payload.token);
    setToken(payload.token);
    setUser(payload.user);
    setAuthError("");
  };

  const login = async (email, password) => {
    const payload = await loginUser({ email, password });
    persistAuth(payload);
  };

  const register = async (name, email, password) => {
    const payload = await registerUser({ name, email, password });
    persistAuth(payload);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setAuthToken("");
    setToken("");
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      authLoading,
      authError,
      setAuthError,
      login,
      register,
      logout,
      isAuthenticated: Boolean(user && token)
    }),
    [user, token, authLoading, authError]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
