import React, { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "admin" | "field" | null;

interface AuthState {
  isLoggedIn: boolean;
  role: UserRole;
  username: string;
}

interface AuthContextType extends AuthState {
  login: (username: string, password: string, role: UserRole) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS = {
  admin: { username: "admin", password: "admin123" },
  field: { username: "field01", password: "field123" },
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [auth, setAuth] = useState<AuthState>({
    isLoggedIn: false,
    role: null,
    username: "",
  });

  const login = (username: string, password: string, role: UserRole): boolean => {
    if (role === "admin" && username === USERS.admin.username && password === USERS.admin.password) {
      setAuth({ isLoggedIn: true, role: "admin", username });
      return true;
    }
    if (role === "field" && username === USERS.field.username && password === USERS.field.password) {
      setAuth({ isLoggedIn: true, role: "field", username });
      return true;
    }
    return false;
  };

  const logout = () => {
    setAuth({ isLoggedIn: false, role: null, username: "" });
  };

  return (
    <AuthContext.Provider value={{ ...auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be within AuthProvider");
  return ctx;
};
