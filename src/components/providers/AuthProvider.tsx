"use client";

import * as React from "react";
import { getCurrentUser, signOut } from "aws-amplify/auth";

export type AuthedUser = {
  id: string;
  name: string;
  email: string;
};

type AuthContextValue = {
  user: AuthedUser | null;
  isAuthenticated: boolean;
  refresh: () => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = React.createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<AuthedUser | null>(null);

  const refresh = React.useCallback(async () => {
    try {
      const current = await getCurrentUser();
      setUser({
        id: current.userId,
        name: current.username,
        email: current.username,
      });
    } catch {
      setUser(null);
    }
  }, []);

  React.useEffect(() => {
    refresh();
  }, [refresh]);

  const logout = React.useCallback(async () => {
    try {
      await signOut();
    } finally {
      setUser(null);
    }
  }, []);

  const value: AuthContextValue = React.useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      refresh,
      logout,
    }),
    [user, refresh, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

