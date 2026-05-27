"use client";

import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/cn";

type InputFieldProps = {
  label: string;
  name: string;
  type?: React.HTMLInputTypeAttribute;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
  error?: string | null;
  rightSlot?: React.ReactNode;
};

export function InputField(props: InputFieldProps) {
  const {
    label,
    name,
    type = "text",
    value,
    onChange,
    placeholder,
    autoComplete,
    error,
    rightSlot,
  } = props;

  const [showPassword, setShowPassword] = React.useState(false);
  const actualType =
    type === "password" ? (showPassword ? "text" : "password") : type;

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={name}
        className="block text-xs font-medium tracking-wide text-muted"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={name}
          name={name}
          type={actualType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={cn(
            "h-11 w-full rounded-xl border border-border bg-surface px-3 pr-11 text-sm text-foreground",
            "shadow-(--shadow) shadow-black/0 transition",
            "placeholder:text-muted/70",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            error && "border-(--accent)/50",
          )}
        />
        <div className="absolute inset-y-0 right-0 flex items-center pr-2">
          {type === "password" ? (
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-lg",
                "text-muted transition hover:bg-surface-2 hover:text-foreground",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              )}
              aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          ) : (
            rightSlot
          )}
        </div>
      </div>
      {error ? <p className="text-xs text-accent">{error}</p> : null}
    </div>
  );
}

