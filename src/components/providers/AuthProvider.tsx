"use client";

import * as React from "react";

export type AuthedUser = {
  id: string;
  name: string;
  email: string;
};

type AuthContextValue = {
  user: AuthedUser | null;
  isAuthenticated: boolean;
  login: (params: { email: string; password: string }) => Promise<void>;
  register: (params: {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
  }) => Promise<void>;
  logout: () => void;
};

const AuthContext = React.createContext<AuthContextValue | null>(null);

const AUTH_STORAGE_KEY = "tokyo-auth-user";

function readStoredUser(): AuthedUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthedUser;
    if (!parsed?.id || !parsed?.email) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<AuthedUser | null>(null);

  React.useEffect(() => {
    setUser(readStoredUser());
  }, []);

  const persist = React.useCallback((next: AuthedUser | null) => {
    setUser(next);
    if (!next) {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
      return;
    }
    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(next));
  }, []);

  const login = React.useCallback(
    async ({ email }: { email: string; password: string }) => {
      await new Promise((r) => setTimeout(r, 350));
      persist({
        id: "u_demo_001",
        name: "Tokyo User",
        email,
      });
    },
    [persist],
  );

  const register = React.useCallback(
    async ({
      name,
      email,
      password,
      confirmPassword,
    }: {
      name: string;
      email: string;
      password: string;
      confirmPassword: string;
    }) => {
      await new Promise((r) => setTimeout(r, 450));
      if (password !== confirmPassword) {
        throw new Error("Mật khẩu xác nhận không khớp.");
      }
      persist({
        id: "u_demo_002",
        name,
        email,
      });
    },
    [persist],
  );

  const logout = React.useCallback(() => {
    persist(null);
  }, [persist]);

  const value: AuthContextValue = React.useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
    }),
    [user, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

