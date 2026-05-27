"use client";

import * as React from "react";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { RouteTransitions } from "@/components/RouteTransitions";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RouteTransitions>{children}</RouteTransitions>
      </AuthProvider>
    </ThemeProvider>
  );
}

