"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/cn";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn(
        "group inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-2 text-sm",
        "shadow-(--shadow) backdrop-blur transition",
        "hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      aria-label="Toggle theme"
    >
      <span
        className={cn(
          "inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-surface-2",
          "transition-transform group-hover:scale-[1.03]",
        )}
      >
        {isDark ? (
          <Moon className="h-4 w-4 text-foreground" />
        ) : (
          <Sun className="h-4 w-4 text-foreground" />
        )}
      </span>
      <span className="text-muted">{isDark ? "Dark" : "Light"}</span>
    </button>
  );
}

