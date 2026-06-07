"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/cn";

function clampCode(raw: string, length: number) {
  return raw.replace(/\D/g, "").slice(0, length);
}

export function OtpInput({
  length = 6,
  value,
  onChange,
  label,
}: {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  label: string;
}) {
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const digits = Array.from({ length }, (_, i) => value[i] ?? "");

  React.useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="relative" onClick={() => inputRef.current?.focus()}>
      <input
        ref={inputRef}
        inputMode="numeric"
        autoComplete="one-time-code"
        value={value}
        onChange={(e) => onChange(clampCode(e.target.value, length))}
        className="sr-only"
        aria-label={label}
      />

      <div className="grid grid-cols-6 gap-2">
        {digits.map((d, idx) => (
          <div
            key={idx}
            className={cn(
              "flex h-12 items-center justify-center rounded-xl border border-border bg-surface text-lg font-semibold",
              "shadow-(--shadow) shadow-black/0 transition",
              idx === value.length ? "ring-2 ring-ring" : "hover:bg-surface-2",
            )}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {d ? (
                <motion.span
                  key={`${idx}-${d}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                >
                  {d}
                </motion.span>
              ) : (
                <motion.span
                  key={`${idx}-empty`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.35 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="text-muted"
                >
                  •
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}

