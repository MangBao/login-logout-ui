"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";

export function Button(
  props: React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant;
    isLoading?: boolean;
  },
) {
  const { className, variant = "primary", isLoading, disabled, ...rest } = props;

  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition will-change-transform " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:opacity-60 disabled:pointer-events-none";

  const variants: Record<Variant, string> = {
    primary:
      "border border-border bg-[color:var(--accent)] text-white shadow-[var(--shadow)] " +
      "hover:brightness-[1.03] hover:scale-[1.01] active:scale-[0.99]",
    secondary:
      "border border-border bg-surface text-foreground shadow-[var(--shadow)] " +
      "hover:bg-surface-2 hover:scale-[1.01] active:scale-[0.99]",
    ghost:
      "border border-transparent bg-transparent text-foreground " +
      "hover:bg-surface-2 active:scale-[0.99]",
  };

  return (
    <button
      {...rest}
      disabled={disabled || isLoading}
      className={cn(base, variants[variant], className)}
    >
      {isLoading ? (
        <span className="inline-flex items-center gap-2">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/60 border-t-white" />
          <span>Đang xử lý</span>
        </span>
      ) : (
        props.children
      )}
    </button>
  );
}

