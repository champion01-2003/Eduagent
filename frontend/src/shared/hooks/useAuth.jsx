import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
} from "react";
import authApi from "../api/authApi";

const AuthContext = createContext(null);

const USER_STORAGE_KEY = "eduagent-user";
const TOKEN_STORAGE_KEY = "eduagent-token";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem(USER_STORAGE_KEY);
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() =>
    localStorage.getItem(TOKEN_STORAGE_KEY)
  );

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_STORAGE_KEY);
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  }, [token]);

  const login = useCallback((userData, accessToken = null) => {
    const normalizedUser = userData
      ? {
          ...userData,
          role: userData.role ? userData.role.toLowerCase() : "student",
        }
      : null;

    setUser(normalizedUser);
    setToken(accessToken);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(USER_STORAGE_KEY);
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }, []);

  // Validate session on mount if token is stored
  useEffect(() => {
    if (!token) return;

    let isMounted = true;
    authApi
      .getCurrentUser()
      .then((data) => {
        if (isMounted && data) {
          setUser((prev) => ({
            ...prev,
            ...data,
            role: data.role ? data.role.toLowerCase() : prev?.role || "student",
          }));
        }
      })
      .catch((err) => {
        if (err.response?.status === 401) {
          logout();
        }
      });

    return () => {
      isMounted = false;
    };
  }, [token, logout]);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: Boolean(token && user),
      role: user?.role ?? null,
      login,
      logout,
      setUser,
      setToken,
      setLoading,
    }),
    [user, token, loading, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }

  return context;
}

export default useAuth;
