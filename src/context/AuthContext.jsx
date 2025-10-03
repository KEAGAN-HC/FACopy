import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();


export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("fitlife_token") || "");
  const [isAuthenticated, setIsAuthenticated] = useState(() => Boolean(token));
  const [user, setUser] = useState(() => {
    const userData = localStorage.getItem("fitlife_user");
    return userData ? JSON.parse(userData) : null;
  });

  const login = (user, tokenValue) => {
    setIsAuthenticated(true);
    setUser(user);
    setToken(tokenValue);
    localStorage.setItem("fitlife_token", tokenValue);
    localStorage.setItem("fitlife_user", JSON.stringify(user));
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setToken("");
    localStorage.removeItem("fitlife_token");
    localStorage.removeItem("fitlife_user");
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
