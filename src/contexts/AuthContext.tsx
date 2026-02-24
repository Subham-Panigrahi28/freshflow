import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface User {
  name: string;
  email: string;
  role: "head_office" | "store_manager";
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string, role: User["role"]) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("freshflow_user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const login = (email: string, _password: string) => {
    const stored = localStorage.getItem("freshflow_users");
    const users: (User & { password: string })[] = stored ? JSON.parse(stored) : [];
    const found = users.find((u) => u.email === email);
    if (found) {
      const { password: _, ...userData } = found;
      setUser(userData);
      localStorage.setItem("freshflow_user", JSON.stringify(userData));
      return true;
    }
    // Demo login
    if (email === "demo@freshflow.in") {
      const demo: User = { name: "Demo User", email, role: "head_office" };
      setUser(demo);
      localStorage.setItem("freshflow_user", JSON.stringify(demo));
      return true;
    }
    return false;
  };

  const signup = (name: string, email: string, password: string, role: User["role"]) => {
    const stored = localStorage.getItem("freshflow_users");
    const users: (User & { password: string })[] = stored ? JSON.parse(stored) : [];
    if (users.find((u) => u.email === email)) return false;
    const newUser = { name, email, password, role };
    users.push(newUser);
    localStorage.setItem("freshflow_users", JSON.stringify(users));
    const { password: _, ...userData } = newUser;
    setUser(userData);
    localStorage.setItem("freshflow_user", JSON.stringify(userData));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("freshflow_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};
